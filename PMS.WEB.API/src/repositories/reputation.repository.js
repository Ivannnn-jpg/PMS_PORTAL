const db = require('../configs/db');

// ── Points ledger ──────────────────────────────────────────────────────────

const addPoints = async (userId, action, points, refId = null, note = null) => {
  const [res] = await db.query(
    `INSERT INTO reputation_points (user_id, action, points, ref_id, note)
     VALUES (?, ?, ?, ?, ?)`,
    [userId, action, points, refId, note]
  );
  return res.insertId;
};

/**
 * Check if a specific (user, action, refId) combo was already credited.
 * Prevents double-awarding when the same row is updated multiple times.
 */
const alreadyCredited = async (userId, action, refId) => {
  const [rows] = await db.query(
    `SELECT id FROM reputation_points WHERE user_id=? AND action=? AND ref_id=? LIMIT 1`,
    [userId, action, refId]
  );
  return rows.length > 0;
};

const getPointsLedger = async (userId, limit = 30) => {
  const [rows] = await db.query(
    `SELECT id, action, points, ref_id, note, created_at
     FROM reputation_points
     WHERE user_id = ?
     ORDER BY created_at DESC
     LIMIT ?`,
    [userId, limit]
  );
  return rows;
};

const getTotalPoints = async (userId) => {
  const [rows] = await db.query(
    `SELECT COALESCE(SUM(points), 0) AS total FROM reputation_points WHERE user_id = ?`,
    [userId]
  );
  return Number(rows[0].total);
};

// ── Summary cache ──────────────────────────────────────────────────────────

const upsertSummary = async (userId, total, streak, longest, tier) => {
  await db.query(
    `INSERT INTO reputation_summary (user_id, total_points, event_streak, longest_streak, tier)
     VALUES (?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
       total_points   = VALUES(total_points),
       event_streak   = VALUES(event_streak),
       longest_streak = VALUES(longest_streak),
       tier           = VALUES(tier),
       last_updated   = NOW()`,
    [userId, total, streak, longest, tier]
  );
};

const getSummary = async (userId) => {
  const [rows] = await db.query(
    `SELECT * FROM reputation_summary WHERE user_id = ?`,
    [userId]
  );
  return rows[0] || null;
};

// ── Leaderboard ────────────────────────────────────────────────────────────

const getLeaderboard = async (limit = 20) => {
  const [rows] = await db.query(
    `SELECT
       rs.user_id,
       rs.total_points,
       rs.event_streak,
       rs.longest_streak,
       rs.tier,
       CONCAT(COALESCE(mp.first_name,''), ' ', COALESCE(mp.last_name,'')) AS full_name,
       mp.specialty,
       mp.photo_url AS avatar_url,
       RANK() OVER (ORDER BY rs.total_points DESC) AS rank_position
     FROM reputation_summary rs
     JOIN users u ON u.id = rs.user_id
     LEFT JOIN member_profile mp ON mp.user_id = rs.user_id
     WHERE u.role_id = 2 AND u.is_active = 1
     ORDER BY rs.total_points DESC
     LIMIT ?`,
    [limit]
  );
  return rows;
};

const getMemberRank = async (userId) => {
  const [rows] = await db.query(
    `SELECT rank_pos FROM (
       SELECT user_id, RANK() OVER (ORDER BY total_points DESC) AS rank_pos
       FROM reputation_summary rs
       JOIN users u ON u.id = rs.user_id
       WHERE u.role_id = 2 AND u.is_active = 1
     ) ranked
     WHERE user_id = ?`,
    [userId]
  );
  return rows[0]?.rank_pos ?? null;
};

// ── Badges ─────────────────────────────────────────────────────────────────

const getAllBadges = async () => {
  const [rows] = await db.query(
    `SELECT slug, label, description, icon, color, threshold, category FROM badges ORDER BY category, threshold`
  );
  return rows;
};

const getMemberBadges = async (userId) => {
  const [rows] = await db.query(
    `SELECT b.slug, b.label, b.description, b.icon, b.color, b.category, mb.earned_at
     FROM member_badges mb
     JOIN badges b ON b.slug = mb.badge_slug
     WHERE mb.user_id = ?
     ORDER BY mb.earned_at DESC`,
    [userId]
  );
  return rows;
};

const awardBadge = async (userId, badgeSlug) => {
  try {
    await db.query(
      `INSERT IGNORE INTO member_badges (user_id, badge_slug) VALUES (?, ?)`,
      [userId, badgeSlug]
    );
  } catch (_) { /* duplicate key — badge already earned */ }
};

const hasBadge = async (userId, badgeSlug) => {
  const [rows] = await db.query(
    `SELECT id FROM member_badges WHERE user_id = ? AND badge_slug = ? LIMIT 1`,
    [userId, badgeSlug]
  );
  return rows.length > 0;
};

// ── Source data queries (used by recalculation) ────────────────────────────

/** Count attended events (attendance_status = 'completed') */
const countAttendedEvents = async (userId) => {
  const [rows] = await db.query(
    `SELECT COUNT(*) AS cnt
     FROM event_registrations er
     JOIN events e ON e.id = er.event_id
     WHERE er.user_id = ? AND er.attendance_status = 'completed'`,
    [userId]
  );
  return Number(rows[0].cnt);
};

/** Count approved CPD submissions */
const countApprovedCpd = async (userId) => {
  const [rows] = await db.query(
    `SELECT COUNT(*) AS cnt FROM cpd_submissions WHERE user_id = ? AND status = 'approved'`,
    [userId]
  );
  return Number(rows[0].cnt);
};

/** Count verified dues payments */
const countVerifiedDues = async (userId) => {
  const [rows] = await db.query(
    `SELECT COUNT(*) AS cnt FROM dues_payments WHERE user_id = ? AND status = 'verified'`,
    [userId]
  );
  return Number(rows[0].cnt);
};

/** Count mission enrollments */
const countMissions = async (userId) => {
  const [rows] = await db.query(
    `SELECT COUNT(*) AS cnt FROM mission_enrollments WHERE user_id = ?`,
    [userId]
  );
  return Number(rows[0].cnt);
};

/**
 * Compute the current seminar streak (consecutive events attended, ordered by date DESC).
 * Streak breaks the moment we find a gap where the member did NOT attend an event
 * that happened between their attended events.
 *
 * Simplified version: consecutive attended events (ignoring gaps in schedule).
 */
const computeEventStreak = async (userId) => {
  // Fetch all attended event dates ordered newest first
  const [rows] = await db.query(
    `SELECT e.event_date
     FROM event_registrations er
     JOIN events e ON e.id = er.event_id
     WHERE er.user_id = ? AND er.attendance_status = 'completed'
     ORDER BY e.event_date DESC`,
    [userId]
  );

  if (!rows.length) return { current: 0, longest: 0 };

  // All past events ordered newest first
  const [allEvents] = await db.query(
    `SELECT event_date FROM events
     WHERE event_date <= CURDATE() AND status != 'cancelled'
     ORDER BY event_date DESC`
  );

  const attendedDates = new Set(rows.map(r => String(r.event_date).slice(0, 10)));
  let current = 0;
  let longest = 0;
  let run = 0;
  let streakBroken = false;

  for (const ev of allEvents) {
    const d = String(ev.event_date).slice(0, 10);
    if (attendedDates.has(d)) {
      run++;
      if (!streakBroken) current = run;
      if (run > longest) longest = run;
    } else {
      if (!streakBroken) streakBroken = true;
      run = 0;
    }
  }

  return { current, longest };
};

/** CPD compliance flag — checks latest record for this user */
const isCpdCompliant = async (userId) => {
  const [rows] = await db.query(
    `SELECT compliance_status FROM cpd_records WHERE user_id = ? AND compliance_status = 'compliant' LIMIT 1`,
    [userId]
  );
  return rows.length > 0;
};

module.exports = {
  addPoints,
  alreadyCredited,
  getPointsLedger,
  getTotalPoints,
  upsertSummary,
  getSummary,
  getLeaderboard,
  getMemberRank,
  getAllBadges,
  getMemberBadges,
  awardBadge,
  hasBadge,
  countAttendedEvents,
  countApprovedCpd,
  countVerifiedDues,
  countMissions,
  computeEventStreak,
  isCpdCompliant,
};
