-- Innovation columns for events table
-- Run once against PMS database

ALTER TABLE events
  ADD COLUMN IF NOT EXISTS full_description  LONGTEXT     NULL AFTER description,
  ADD COLUMN IF NOT EXISTS speaker           VARCHAR(255) NULL AFTER organizer,
  ADD COLUMN IF NOT EXISTS waitlist_enabled  TINYINT(1)   NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS agenda_json       LONGTEXT     NULL,
  ADD COLUMN IF NOT EXISTS breakdown_json    LONGTEXT     NULL,
  ADD COLUMN IF NOT EXISTS image_url         TEXT         NULL;
