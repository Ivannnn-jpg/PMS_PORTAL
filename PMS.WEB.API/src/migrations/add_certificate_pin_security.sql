-- ─────────────────────────────────────────────────────────────────────────────
-- Migration: Certificate PIN Security Layer
-- PIN = last 4 digits of PRC License, bcrypt-hashed
-- ─────────────────────────────────────────────────────────────────────────────

-- 1. Add PIN security columns to certificates
ALTER TABLE `certificates`
  ADD COLUMN IF NOT EXISTS `pin_hash`     VARCHAR(255) NULL            AFTER `status`,
  ADD COLUMN IF NOT EXISTS `pin_attempts` TINYINT UNSIGNED NOT NULL DEFAULT 0 AFTER `pin_hash`,
  ADD COLUMN IF NOT EXISTS `locked_until` DATETIME NULL                AFTER `pin_attempts`;

-- 2. Verification sessions (short-lived tokens after correct PIN)
CREATE TABLE IF NOT EXISTS `certificate_verify_sessions` (
  `id`             INT UNSIGNED    NOT NULL AUTO_INCREMENT,
  `certificate_id` INT             NOT NULL,
  `session_token`  VARCHAR(128)    NOT NULL,
  `expires_at`     DATETIME        NOT NULL,
  `ip_address`     VARCHAR(45)     NULL,
  `created_at`     DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE  KEY `uq_token`   (`session_token`),
  KEY     `idx_cert_exp`   (`certificate_id`, `expires_at`),
  CONSTRAINT `fk_cvs_cert`
    FOREIGN KEY (`certificate_id`) REFERENCES `certificates` (`id`)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. Audit log for PIN events
CREATE TABLE IF NOT EXISTS `certificate_audit_logs` (
  `id`             INT UNSIGNED    NOT NULL AUTO_INCREMENT,
  `certificate_id` INT             NOT NULL,
  `event_type`     ENUM(
                     'pin_success','pin_fail',
                     'download','view','lockout'
                   )               NOT NULL,
  `ip_address`     VARCHAR(45)     NULL,
  `user_agent`     VARCHAR(500)    NULL,
  `created_at`     DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_cal_cert`  (`certificate_id`),
  KEY `idx_cal_event` (`event_type`),
  KEY `idx_cal_time`  (`created_at`),
  CONSTRAINT `fk_cal_cert`
    FOREIGN KEY (`certificate_id`) REFERENCES `certificates` (`id`)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ─── Done ────────────────────────────────────────────────────────────────────
