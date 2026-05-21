const db = require("../configs/db");

// ----------------------------------------------------------------------
// Event CRUD operations
// ----------------------------------------------------------------------
const findRegistrationByQr = async (
  registrationId,
  userId,
  eventId
) => {

  const [rows] = await db.query(`
    SELECT
      er.*,
      CONCAT(COALESCE(mp.first_name,''), ' ', COALESCE(mp.last_name,'')) AS user_name,
      u.email
    FROM event_registrations er
    JOIN users u ON u.id = er.user_id
    LEFT JOIN member_profile mp ON mp.user_id = u.id
    WHERE
      er.id = ?
      AND er.user_id = ?
      AND er.event_id = ?
  `, [registrationId, userId, eventId]);

  return rows[0];
};

const checkIn = async (registrationId) => {
  await db.query(`
    UPDATE event_registrations
    SET check_in_time = NOW(), attendance_status = 'checked_in'
    WHERE id = ?
  `, [registrationId]);
};

const checkOut = async (registrationId) => {
  await db.query(`
    UPDATE event_registrations
    SET check_out_time = NOW(), attendance_status = 'completed', cpd_credited = 1
    WHERE id = ?
  `, [registrationId]);
};

// Member self-reported check-in with a specific time string
const selfCheckIn = async (registrationId, timeStr) => {
  await db.query(`
    UPDATE event_registrations
    SET check_in_time = ?, attendance_status = 'checked_in'
    WHERE id = ? AND check_in_time IS NULL
  `, [timeStr, registrationId]);
};

// Member self-reported check-out with a specific time string
const selfCheckOut = async (registrationId, timeStr) => {
  await db.query(`
    UPDATE event_registrations
    SET check_out_time = ?, attendance_status = 'completed', cpd_credited = 1
    WHERE id = ? AND check_in_time IS NOT NULL AND check_out_time IS NULL
  `, [timeStr, registrationId]);
};
const findAllEvents = async ({
  search = "",
  status = "",
  page = 1,
  limit = 20,
} = {}) => {
  const offset = (page - 1) * limit;
  let where = "e.deleted_at IS NULL";
  const params = [];

  if (status && status !== "all") {
    where += " AND e.status = ?";
    params.push(status);
  }
  if (search) {
    where +=
      " AND (e.title LIKE ? OR e.location LIKE ? OR e.description LIKE ?)";
    const like = `%${search}%`;
    params.push(like, like, like);
  }

  const [rows] = await db.query(
    `SELECT e.*, COALESCE(r.enrolled, 0) AS enrolled
     FROM events e
     LEFT JOIN (SELECT event_id, COUNT(*) AS enrolled FROM event_registrations GROUP BY event_id) r
       ON r.event_id = e.id
     WHERE ${where}
     ORDER BY e.event_date DESC LIMIT ? OFFSET ?`,
    [...params, limit, offset],
  );
  const [[{ total }]] = await db.query(
    `SELECT COUNT(*) AS total FROM events e WHERE ${where}`,
    params,
  );
  return { data: rows, total, page, limit };
};

const findEventById = async (id) => {
  const [rows] = await db.query(
    `SELECT e.*, COALESCE(r.enrolled, 0) AS enrolled
     FROM events e
     LEFT JOIN (SELECT event_id, COUNT(*) AS enrolled FROM event_registrations GROUP BY event_id) r
       ON r.event_id = e.id
     WHERE e.id = ? AND e.deleted_at IS NULL`,
    [id],
  );
  return rows[0] || null;
};

const createEvent = async (data) => {
  const {
    title, description, full_description, event_date, event_time,
    location, organizer, type, fee, max_slots, total_slots, cpd_units, status,
    created_by, speaker, waitlist_enabled, agenda_json, breakdown_json, image_url,
  } = data;
  const slots = max_slots || total_slots || null;
  const correctDate = event_date ? `${event_date.slice(0, 10)} 12:00:00` : null;
  const [result] = await db.query(
    `INSERT INTO events (title, description, full_description, event_date, event_time, location,
     organizer, type, fee, max_slots, cpd_units, status, created_by,
     speaker, waitlist_enabled, agenda_json, breakdown_json, image_url)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      title,
      description     || null,
      full_description || null,
      correctDate,
      event_time      || null,
      location        || null,
      organizer       || null,
      type            || 'Seminar',
      fee             || 0,
      slots,
      cpd_units       || 0,
      status          || 'upcoming',
      created_by,
      speaker         || null,
      waitlist_enabled ? 1 : 0,
      agenda_json     || null,
      breakdown_json  || null,
      image_url       || null,
    ],
  );
  return result.insertId;
};

const updateEvent = async (id, data) => {
  const {
    title, description, full_description, event_date, event_time,
    location, organizer, type, fee, max_slots, cpd_units, status,
    speaker, waitlist_enabled, agenda_json, breakdown_json, image_url,
  } = data;
  const correctDate = event_date ? `${event_date.slice(0, 10)} 12:00:00` : null;
  const [result] = await db.query(
    `UPDATE events SET title=?, description=?, full_description=?, event_date=?, event_time=?,
     location=?, organizer=?, type=?, fee=?, max_slots=?, cpd_units=?, status=?,
     speaker=?, waitlist_enabled=?, agenda_json=?, breakdown_json=?, image_url=?
     WHERE id=? AND deleted_at IS NULL`,
    [
      title,
      description || null,
      full_description || null,
      correctDate,
      event_time || null,
      location || null,
      organizer || null,
      type || 'Seminar',
      fee || 0,
      max_slots || null,
      cpd_units || 0,
      status || 'upcoming',
      speaker || null,
      waitlist_enabled ? 1 : 0,
      agenda_json    || null,
      breakdown_json || null,
      image_url      || null,
      id,
    ],
  );
  return result.affectedRows > 0;
};

const softDeleteEvent = async (id) => {
  const [result] = await db.query(
    "UPDATE events SET deleted_at = NOW() WHERE id = ? AND deleted_at IS NULL",
    [id],
  );
  return result.affectedRows > 0;
};

const countRegistrations = async (eventId) => {
  const [[{ count }]] = await db.query(
    "SELECT COUNT(*) AS count FROM event_registrations WHERE event_id = ?",
    [eventId],
  );
  return count;
};

// ----------------------------------------------------------------------
// Registration operations
// ----------------------------------------------------------------------
const findRegistration = async (eventId, userId) => {
  const [rows] = await db.query(
    "SELECT * FROM event_registrations WHERE event_id = ? AND user_id = ?",
    [eventId, userId],
  );
  return rows[0] || null;
};

const findRegistrationById = async (id) => {
  const [rows] = await db.query(
    "SELECT * FROM event_registrations WHERE id = ?",
    [id],
  );
  return rows[0] || null;
};

const createRegistration = async (eventId, userId) => {
  const [result] = await db.query(
    "INSERT INTO event_registrations (event_id, user_id, registered_at) VALUES (?, ?, NOW())",
    [eventId, userId],
  );
  return result.insertId;
};

const deleteRegistration = async (id) => {
  await db.query("DELETE FROM event_registrations WHERE id = ?", [id]);
};

const findRegistrationsByUser = async (userId) => {
  const [rows] = await db.query(
    `SELECT e.*, er.id AS registration_id, er.registered_at,
            er.check_in_time, er.check_out_time, er.receipt_generated,
            er.qr_code, er.qr_data, er.attendance_status
     FROM event_registrations er
     JOIN events e ON er.event_id = e.id
     WHERE er.user_id = ? AND e.deleted_at IS NULL
     ORDER BY e.event_date DESC`,
    [userId],
  );
  return rows;
};

const findRegistrationsWithUserDetails = async (eventId) => {
  const [rows] = await db.query(
    `SELECT er.id, er.user_id, er.registered_at,
            er.check_in_time, er.check_out_time, er.receipt_generated,
            er.qr_code, er.qr_data, er.attendance_status,
            CONCAT(COALESCE(mp.first_name,''), ' ', COALESCE(mp.last_name,'')) AS user_name,
            u.email,
            mp.photo_url
     FROM event_registrations er
     JOIN users u ON er.user_id = u.id
     LEFT JOIN member_profile mp ON mp.user_id = u.id
     WHERE er.event_id = ?
     ORDER BY er.registered_at`,
    [eventId],
  );
  return rows;
};

// ----------------------------------------------------------------------
// Attendance operations
// ----------------------------------------------------------------------
const updateRegistrationCheckIn = async (id, time) => {
  await db.query(
    "UPDATE event_registrations SET check_in_time = ? WHERE id = ?",
    [time, id],
  );
};

const updateRegistrationCheckOut = async (id, time) => {
  await db.query(
    "UPDATE event_registrations SET check_out_time = ? WHERE id = ?",
    [time, id],
  );
};

const markReceiptGenerated = async (registrationId) => {
  await db.query(
    "UPDATE event_registrations SET receipt_generated = 1 WHERE id = ?",
    [registrationId],
  );
};

// ----------------------------------------------------------------------
// CPD points
// ----------------------------------------------------------------------
const awardCpdPoints = async (userId, units) => {
  await db.query(
    `INSERT INTO cpd_records (user_id, total_units, compliance_status)
     VALUES (?, ?, 'compliant')
     ON DUPLICATE KEY UPDATE
       total_units = total_units + ?,
       compliance_status = CASE WHEN total_units + ? >= 15 THEN 'compliant' ELSE 'non-compliant' END`,
    [userId, units, units, units],
  );
};

const createRegistrationQr = async (
  registrationId,
  qrCode,
  qrData
) => {

  await db.query(`
    UPDATE event_registrations
    SET
      qr_code = ?,
      qr_data = ?
    WHERE id = ?
  `, [qrCode, qrData, registrationId]);
};

// ----------------------------------------------------------------------
// Receipt data (member's own registration for an event)
// ----------------------------------------------------------------------
const findMemberReceiptData = async (eventId, userId) => {
  const [rows] = await db.query(
    `SELECT er.id AS registration_id, er.registered_at, er.check_in_time, er.check_out_time,
            er.receipt_generated,
            e.title AS event_title, e.event_date, e.event_time, e.location,
            e.cpd_units, e.description,
            CONCAT(COALESCE(mp.first_name,''), ' ', COALESCE(mp.last_name,'')) AS member_name,
            u.email
     FROM event_registrations er
     JOIN events e ON er.event_id = e.id
     JOIN users u ON er.user_id = u.id
     LEFT JOIN member_profile mp ON mp.user_id = u.id
     WHERE er.event_id = ? AND er.user_id = ? AND e.deleted_at IS NULL`,
    [eventId, userId],
  );
  return rows[0] || null;
};

// ----------------------------------------------------------------------
// Innovation 3: Smart Event Recommendations
// Analyzes member's CPD category gaps → returns matching upcoming events
// ----------------------------------------------------------------------
const findRecommendedEvents = async (userId) => {
  // Step 1: Calculate how many CPD units the member has per category
  const [attended] = await db.query(`
    SELECT
      CASE
        WHEN LOWER(e.type) LIKE '%webinar%' OR LOWER(e.type) LIKE '%online%' OR LOWER(e.type) LIKE '%virtual%' THEN 'Webinars / E-Learning'
        WHEN LOWER(e.type) LIKE '%convention%' OR LOWER(e.type) LIKE '%assembly%' OR LOWER(e.type) LIKE '%congress%' THEN 'Conventions / Assemblies'
        WHEN LOWER(e.type) LIKE '%mission%' OR LOWER(e.type) LIKE '%outreach%' THEN 'Medical Missions / Service'
        ELSE 'Live Activities / Seminars'
      END AS category,
      COALESCE(SUM(e.cpd_units), 0) AS units
    FROM event_registrations er
    JOIN events e ON e.id = er.event_id
    WHERE er.user_id = ? AND er.check_out_time IS NOT NULL AND e.deleted_at IS NULL
    GROUP BY category
  `, [userId]);

  // Step 2: Build category → units map, default 0 for missing
  const catUnits = {
    'Live Activities / Seminars': 0,
    'Conventions / Assemblies': 0,
    'Webinars / E-Learning': 0,
    'Medical Missions / Service': 0,
  };
  for (const row of attended) catUnits[row.category] = Number(row.units);

  // Step 3: Rank by most needed (fewest units = top priority)
  const weakest = Object.entries(catUnits).sort((a, b) => a[1] - b[1]);
  const topWeak = weakest[0][0];
  const secondWeak = weakest[1][0];

  // Step 4: Map categories → SQL LIKE patterns for event type/title
  const catKeywords = {
    'Live Activities / Seminars':    ['seminar','training','workshop','lecture','forum'],
    'Conventions / Assemblies':      ['convention','assembly','congress','summit','conference'],
    'Webinars / E-Learning':         ['webinar','online','virtual','e-learning'],
    'Medical Missions / Service':    ['mission','outreach','service','community'],
  };

  const keywords = [...(catKeywords[topWeak] || []), ...(catKeywords[secondWeak] || [])];
  const likeClauses = keywords.map(() => `(LOWER(e.type) LIKE ? OR LOWER(e.title) LIKE ?)`).join(' OR ');
  const likeParams = keywords.flatMap(k => [`%${k}%`, `%${k}%`]);

  const [events] = await db.query(`
    SELECT e.*,
      COUNT(er2.id) AS enrolled,
      ? AS recommended_because
    FROM events e
    LEFT JOIN event_registrations er2 ON er2.event_id = e.id
    WHERE e.deleted_at IS NULL
      AND e.status IN ('upcoming','ongoing')
      AND e.id NOT IN (SELECT event_id FROM event_registrations WHERE user_id = ?)
      AND (${likeClauses})
    GROUP BY e.id
    ORDER BY e.event_date ASC
    LIMIT 4
  `, [topWeak, userId, ...likeParams]);

  return { events, weakCategory: topWeak, categoryUnits: catUnits };
};

// ----------------------------------------------------------------------
// ── Innovation: Waitlist ─────────────────────────────────────────────
const findWaitlistEntry = async (eventId, userId) => {
  const [rows] = await db.query(
    `SELECT * FROM event_waitlist WHERE event_id = ? AND user_id = ? LIMIT 1`,
    [eventId, userId]
  );
  return rows[0] || null;
};

const addToWaitlist = async (eventId, userId) => {
  // Find next position
  const [pos] = await db.query(
    `SELECT COALESCE(MAX(position), 0) + 1 AS next_pos FROM event_waitlist WHERE event_id = ?`,
    [eventId]
  );
  const position = pos[0].next_pos;
  const [result] = await db.query(
    `INSERT INTO event_waitlist (event_id, user_id, position, joined_at) VALUES (?, ?, ?, NOW())`,
    [eventId, userId, position]
  );
  return { id: result.insertId, position };
};

const removeFromWaitlist = async (eventId, userId) => {
  await db.query(
    `DELETE FROM event_waitlist WHERE event_id = ? AND user_id = ?`,
    [eventId, userId]
  );
};

const getWaitlistPosition = async (eventId, userId) => {
  const [rows] = await db.query(
    `SELECT position FROM event_waitlist WHERE event_id = ? AND user_id = ?`,
    [eventId, userId]
  );
  return rows[0]?.position ?? null;
};

const promoteFromWaitlist = async (eventId) => {
  // Get the first person on the waitlist
  const [rows] = await db.query(
    `SELECT w.*, CONCAT(COALESCE(mp.first_name,''), ' ', COALESCE(mp.last_name,'')) AS full_name, u.email
     FROM event_waitlist w
     JOIN users u ON u.id = w.user_id
     LEFT JOIN member_profile mp ON mp.user_id = u.id
     WHERE w.event_id = ?
     ORDER BY w.position ASC
     LIMIT 1`,
    [eventId]
  );
  if (!rows[0]) return null;
  const promoted = rows[0];
  // Remove from waitlist
  await db.query(`DELETE FROM event_waitlist WHERE id = ?`, [promoted.id]);
  // Re-number remaining (safe, one statement)
  const [remaining] = await db.query(
    `SELECT id FROM event_waitlist WHERE event_id = ? ORDER BY position ASC`,
    [eventId]
  );
  for (let i = 0; i < remaining.length; i++) {
    await db.query(`UPDATE event_waitlist SET position = ? WHERE id = ?`, [i + 1, remaining[i].id]);
  }
  return promoted;
};

const getWaitlistCount = async (eventId) => {
  const [rows] = await db.query(
    `SELECT COUNT(*) AS cnt FROM event_waitlist WHERE event_id = ?`,
    [eventId]
  );
  return rows[0].cnt;
};

// ----------------------------------------------------------------------
// Event-level QR (displayed at venue; members scan this to self-check-in/out)
// ----------------------------------------------------------------------
const updateEventQR = async (eventId, qrCode, qrData) => {
  await db.query(
    `UPDATE events SET event_qr_code = ?, event_qr_data = ? WHERE id = ?`,
    [qrCode, qrData, eventId]
  );
};

// Module exports
// ----------------------------------------------------------------------
module.exports = {
  findAllEvents,
  findEventById,
  createEvent,
  updateEvent,
  softDeleteEvent,
  countRegistrations,
  findRegistration,
  findRegistrationById,
  findRegistrationByQr,
  createRegistration,
  deleteRegistration,
  findRegistrationsByUser,
  findRegistrationsWithUserDetails,
  updateRegistrationCheckIn,
  updateRegistrationCheckOut,
  checkIn,
  checkOut,
  selfCheckIn,
  selfCheckOut,
  markReceiptGenerated,
  awardCpdPoints,
  findMemberReceiptData,
  createRegistrationQr,
  findRecommendedEvents,
  findWaitlistEntry,
  addToWaitlist,
  removeFromWaitlist,
  getWaitlistPosition,
  promoteFromWaitlist,
  getWaitlistCount,
  updateEventQR,
};
