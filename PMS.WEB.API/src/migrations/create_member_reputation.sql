-- ============================================================
-- Innovation 3: Member Reputation / Participation Points
-- ============================================================

-- Points ledger: one row per earning event
CREATE TABLE IF NOT EXISTS reputation_points (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id       INT          NOT NULL,
  action        VARCHAR(60)  NOT NULL COMMENT 'e.g. event_attended, cpd_approved, dues_paid, mission_joined',
  points        SMALLINT     NOT NULL DEFAULT 0,
  ref_id        INT          NULL     COMMENT 'FK to source row (event_reg id, cpd_sub id, etc.)',
  note          VARCHAR(200) NULL,
  created_at    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_rp_user   (user_id),
  INDEX idx_rp_action (action)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Aggregated cache: one row per member (rebuilt on demand)
CREATE TABLE IF NOT EXISTS reputation_summary (
  user_id          INT          NOT NULL PRIMARY KEY,
  total_points     INT UNSIGNED NOT NULL DEFAULT 0,
  event_streak     SMALLINT     NOT NULL DEFAULT 0 COMMENT 'consecutive events attended',
  longest_streak   SMALLINT     NOT NULL DEFAULT 0,
  rank_position    INT UNSIGNED NULL     COMMENT 'refreshed by leaderboard query',
  tier             VARCHAR(30)  NOT NULL DEFAULT 'Newcomer',
  last_updated     DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Badge catalogue
CREATE TABLE IF NOT EXISTS badges (
  id          SMALLINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug        VARCHAR(60)  NOT NULL UNIQUE,
  label       VARCHAR(80)  NOT NULL,
  description VARCHAR(255) NOT NULL,
  icon        VARCHAR(10)  NOT NULL COMMENT 'emoji icon',
  color       VARCHAR(20)  NOT NULL DEFAULT '#6ee7c0',
  threshold   INT          NOT NULL DEFAULT 1 COMMENT 'points required (0 = manual/event-based)',
  category    VARCHAR(30)  NOT NULL DEFAULT 'general'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Member ↔ badge (earned once per slug)
CREATE TABLE IF NOT EXISTS member_badges (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id     INT         NOT NULL,
  badge_slug  VARCHAR(60) NOT NULL,
  earned_at   DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_mb (user_id, badge_slug),
  FOREIGN KEY (user_id)    REFERENCES users(id)   ON DELETE CASCADE,
  FOREIGN KEY (badge_slug) REFERENCES badges(slug) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ── Seed badge catalogue ──────────────────────────────────────
INSERT IGNORE INTO badges (slug, label, description, icon, color, threshold, category) VALUES
  ('first_steps',       'First Steps',          'Earned your first participation point',                   '🌱', '#6ee7c0', 1,   'general'),
  ('event_attendee',    'Event Attendee',        'Attended your first seminar / event',                    '🎟️', '#6ee7c0', 0,   'events'),
  ('regular_attendee',  'Regular Attendee',      'Attended 5 or more events',                              '📅', '#4ade80', 0,   'events'),
  ('seminar_devotee',   'Seminar Devotee',       'Attended 10 or more events',                             '🏛️', '#22c55e', 0,   'events'),
  ('streak_starter',    'Streak Starter',        'Attended 3 consecutive events',                          '🔥', '#fb923c', 0,   'streaks'),
  ('streak_master',     'Streak Master',         'Attended 5 consecutive events',                          '⚡', '#f97316', 0,   'streaks'),
  ('cpd_achiever',      'CPD Achiever',          'Reached CPD compliance for the year',                    '🎓', '#60a5fa', 0,   'cpd'),
  ('cpd_champion',      'CPD Champion',          'Had 3 CPD submissions approved',                         '🏆', '#3b82f6', 0,   'cpd'),
  ('dues_champion',     'Dues Champion',         'Paid membership dues on time for 2+ consecutive years',  '💳', '#a78bfa', 0,   'dues'),
  ('mission_volunteer', 'Mission Volunteer',     'Joined at least one medical mission',                    '❤️', '#f43f5e', 0,   'missions'),
  ('mission_hero',      'Mission Hero',          'Joined 3 or more medical missions',                      '🦸', '#e11d48', 0,   'missions'),
  ('top_10',            'Top 10',                'Ranked in the top 10 on the engagement leaderboard',     '🥇', '#fbbf24', 0,   'ranking'),
  ('top_3',             'Top 3',                 'Ranked in the top 3 on the engagement leaderboard',      '👑', '#f59e0b', 0,   'ranking'),
  ('centurion',         'Centurion',             'Accumulated 100 participation points',                   '💯', '#6ee7c0', 100, 'general'),
  ('legend',            'Legend',                'Accumulated 500 participation points',                   '🌟', '#fcd34d', 500, 'general');
