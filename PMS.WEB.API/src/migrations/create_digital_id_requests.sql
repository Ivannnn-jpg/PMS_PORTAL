-- Digital ID Request table
CREATE TABLE IF NOT EXISTS digital_id_requests (
  id             INT AUTO_INCREMENT PRIMARY KEY,
  user_id        INT          NOT NULL,
  status         ENUM('pending','approved','rejected') NOT NULL DEFAULT 'pending',
  id_number      VARCHAR(32)  NULL,           -- e.g. PMS-2026-00042
  valid_from     DATE         NULL,
  valid_until    DATE         NULL,
  reject_reason  VARCHAR(500) NULL,
  requested_at   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  reviewed_at    TIMESTAMP    NULL,
  reviewed_by    INT          NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
