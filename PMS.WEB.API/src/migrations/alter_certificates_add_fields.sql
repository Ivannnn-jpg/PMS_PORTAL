-- ──────────────────────────────────────────────────────────────────────────────
-- Migration: alter `certificates` to support full PMS cert management
-- Based on actual table exported from phpMyAdmin (MariaDB 10.4.32)
--
-- COLUMNS THAT ALREADY EXIST (do NOT re-add):
--   id, user_id, cpd_activity_id, certificate_no, certificate_url,
--   qr_code, issued_date, expiry_date, status, description
--
-- COLUMNS BEING ADDED:
--   title, type, issued_by, created_at
-- ──────────────────────────────────────────────────────────────────────────────

-- 1. Certificate title (e.g. "Board Certification in Cardiology")
ALTER TABLE `certificates`
  ADD COLUMN IF NOT EXISTS `title` VARCHAR(300) NOT NULL DEFAULT '' AFTER `user_id`;

-- 2. Certificate type
ALTER TABLE `certificates`
  ADD COLUMN IF NOT EXISTS `type` ENUM(
    'cpd','event','mission','membership',
    'specialty','goodstanding','attendance','service'
  ) NOT NULL DEFAULT 'cpd' AFTER `title`;

-- 3. Admin who issued the certificate (FK to users)
ALTER TABLE `certificates`
  ADD COLUMN IF NOT EXISTS `issued_by` INT(11) DEFAULT NULL AFTER `description`;

-- 4. created_at timestamp (used for ORDER BY in list queries)
ALTER TABLE `certificates`
  ADD COLUMN IF NOT EXISTS `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP AFTER `issued_by`;

-- 5. Make certificate_no NOT NULL (backfill first, then tighten)
UPDATE `certificates`
SET `certificate_no` = CONCAT('CERT-', YEAR(COALESCE(`issued_date`, NOW())), '-', LPAD(`id`, 3, '0'))
WHERE `certificate_no` IS NULL OR `certificate_no` = '';

ALTER TABLE `certificates`
  MODIFY COLUMN `certificate_no` VARCHAR(80) NOT NULL;

-- ── Done ──────────────────────────────────────────────────────────────────────
-- Final column order will be:
--   id | user_id | title | type | cpd_activity_id | certificate_no |
--   certificate_url | qr_code | issued_date | expiry_date | status |
--   description | issued_by | created_at
