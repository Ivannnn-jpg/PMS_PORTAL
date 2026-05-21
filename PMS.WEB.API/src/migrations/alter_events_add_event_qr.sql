-- Add event-level QR code columns to events table
-- Run once: allows each event to have its own check-in QR displayed at venue

ALTER TABLE events
  ADD COLUMN IF NOT EXISTS event_qr_code MEDIUMTEXT NULL COMMENT 'Base64 PNG QR for event check-in (displayed at venue)',
  ADD COLUMN IF NOT EXISTS event_qr_data VARCHAR(64)  NULL COMMENT 'Raw QR data: EVENT:{id}';

-- Backfill any existing events that are missing QR codes
-- (The Node.js startup script or a manual call to POST /events/:id/generate-event-qr will do this)
