-- Innovation: Event Waitlist
-- Run this once against your PMS database

CREATE TABLE IF NOT EXISTS event_waitlist (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  event_id    INT         NOT NULL,
  user_id     INT         NOT NULL,
  position    INT         NOT NULL DEFAULT 1,
  joined_at   DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_event_user (event_id, user_id),
  INDEX idx_event_pos (event_id, position),
  FOREIGN KEY (event_id) REFERENCES events(id)  ON DELETE CASCADE,
  FOREIGN KEY (user_id)  REFERENCES users(id)   ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
