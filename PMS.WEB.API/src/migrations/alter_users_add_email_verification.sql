-- Email verification + password-reset token columns for users table
-- Run once against the PMS database (safe to re-run — uses IF NOT EXISTS)

ALTER TABLE users
  ADD COLUMN IF NOT EXISTS email_verified              TINYINT(1)   NOT NULL DEFAULT 0          AFTER is_active,
  ADD COLUMN IF NOT EXISTS verification_token          VARCHAR(128)          DEFAULT NULL        AFTER email_verified,
  ADD COLUMN IF NOT EXISTS verification_token_expires  DATETIME              DEFAULT NULL        AFTER verification_token,
  ADD COLUMN IF NOT EXISTS reset_token                 VARCHAR(128)          DEFAULT NULL        AFTER verification_token_expires,
  ADD COLUMN IF NOT EXISTS reset_token_expires         DATETIME              DEFAULT NULL        AFTER reset_token;
