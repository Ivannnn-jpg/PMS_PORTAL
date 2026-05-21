-- ─────────────────────────────────────────────────────────────────────────────
-- Migration: Member scan log — persists every QR verification event
-- ─────────────────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS `member_scan_logs` (
  `id`              INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `scanned_user_id` INT          NOT NULL COMMENT 'member who was scanned',
  `scanned_by`      INT          NOT NULL COMMENT 'admin user who scanned',
  `is_signed`       TINYINT(1)   NOT NULL DEFAULT 0,
  `cpd_earned`      DECIMAL(8,2) NOT NULL DEFAULT 0,
  `cpd_required`    DECIMAL(8,2) NOT NULL DEFAULT 0,
  `compliance_pct`  TINYINT      NOT NULL DEFAULT 0,
  `scanned_at`      DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_msl_member`  (`scanned_user_id`),
  KEY `idx_msl_admin`   (`scanned_by`),
  KEY `idx_msl_time`    (`scanned_at`),
  CONSTRAINT `fk_msl_member` FOREIGN KEY (`scanned_user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_msl_admin`  FOREIGN KEY (`scanned_by`)      REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
