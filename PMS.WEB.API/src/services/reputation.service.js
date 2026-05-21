const repo = require('../repositories/reputation.repository');

// ── Points per action ──────────────────────────────────────────────────────
const POINTS = {
  event_attended:  10,
  cpd_approved:    15,
  dues_paid:       20,
  mission_joined:  25,
};

// ── Tier thresholds ────────────────────────────────────────────────────────
const TIERS = [
  { min: 500, label: 'Legend'    },
  { min: 200, label: 'Champion'  },
  { min: 100, label: 'Achiever'  },
  { min:  50, label: 'Contributor'},
  { min:   1, label: 'Newcomer'  },
  { min:   0, label: 'Newcomer'  },
];

function resolveTier(points) {
  for (const t of TIERS) {
    if (points >= t.min) return t.label;
  }
  return 'Newcomer';
}

// ── Core: award points ──────────────────────────────────────────────────────

/**
 * Award points for an action, guarded against double-crediting.
 * @param {number} userId
 * @param {'event_attended'|'cpd_approved'|'dues_paid'|'mission_joined'} action
 * @param {number} refId   - source row id
 * @param {string} [note]
 */
const awardPoints = async (userId, action, refId, note) => {
  // Idempotency guard
  if (await repo.alreadyCredited(userId, action, refId)) return null;

  const pts = POINTS[action] ?? 5;
  const ledgerId = await repo.addPoints(userId, action, pts, refId, note || null);

  // Immediately recalculate summary + check badges
  await recalculate(userId);

  return { ledgerId, points: pts };
};

// ── Full recalculation (idempotent) ────────────────────────────────────────

const recalculate = async (userId) => {
  const total          = await repo.getTotalPoints(userId);
  const { current, longest } = await repo.computeEventStreak(userId);
  const tier           = resolveTier(total);

  await repo.upsertSummary(userId, total, current, longest, tier);

  // ── Badge evaluation ──────────────────────────────────────────────────
  const attended = await repo.countAttendedEvents(userId);
  const cpdCount = await repo.countApprovedCpd(userId);
  const missions = await repo.countMissions(userId);
  const dues     = await repo.countVerifiedDues(userId);
  const cpd      = await repo.isCpdCompliant(userId);

  const checks = [
    // slug,                condition
    ['first_steps',        total >= 1           ],
    ['event_attendee',     attended >= 1         ],
    ['regular_attendee',   attended >= 5         ],
    ['seminar_devotee',    attended >= 10        ],
    ['streak_starter',     current >= 3          ],
    ['streak_master',      current >= 5          ],
    ['cpd_achiever',       cpd                   ],
    ['cpd_champion',       cpdCount >= 3         ],
    ['dues_champion',      dues >= 2             ],
    ['mission_volunteer',  missions >= 1         ],
    ['mission_hero',       missions >= 3         ],
    ['centurion',          total >= 100          ],
    ['legend',             total >= 500          ],
  ];

  for (const [slug, earned] of checks) {
    if (earned) await repo.awardBadge(userId, slug);
  }

  return { total, current, longest, tier };
};

// ── Rank badges (top-10 / top-3) ──────────────────────────────────────────
const refreshRankBadges = async () => {
  const board = await repo.getLeaderboard(10);
  for (let i = 0; i < board.length; i++) {
    const uid = board[i].user_id;
    await repo.awardBadge(uid, 'top_10');
    if (i < 3) await repo.awardBadge(uid, 'top_3');
  }
};

// ── Public API ─────────────────────────────────────────────────────────────

const getMyReputation = async (userId) => {
  // Ensure summary row exists (lazy init for users who haven't done anything yet)
  let summary = await repo.getSummary(userId);
  if (!summary) {
    await recalculate(userId);
    summary = await repo.getSummary(userId);
  }

  const rank    = await repo.getMemberRank(userId);
  const badges  = await repo.getMemberBadges(userId);
  const ledger  = await repo.getPointsLedger(userId, 20);

  return {
    summary: { ...summary, rank_position: rank },
    badges,
    ledger,
  };
};

const getLeaderboard = async (limit = 20) => {
  await refreshRankBadges();
  return repo.getLeaderboard(limit);
};

const getAllBadges = async () => repo.getAllBadges();

module.exports = {
  awardPoints,
  recalculate,
  getMyReputation,
  getLeaderboard,
  getAllBadges,
  refreshRankBadges,
};
