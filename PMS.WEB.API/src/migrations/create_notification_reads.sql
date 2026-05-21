-- ─────────────────────────────────────────────────────────────────────────────
-- Migration: Notification read-state tracking
-- Tracks which composite notification IDs a user has already read
-- ─────────────────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS `notification_reads` (
  `id`          INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  `user_id`     INT           NOT NULL,
  `notif_id`    VARCHAR(64)   NOT NULL COMMENT 'composite: "activity-<audit_log_id>" or "announcement-<id>"',
  `read_at`     DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_user_notif` (`user_id`, `notif_id`),
  KEY `idx_nr_user` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
