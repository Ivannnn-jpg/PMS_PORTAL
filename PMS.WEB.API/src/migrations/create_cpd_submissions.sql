

CREATE TABLE IF NOT EXISTS `cpd_submissions` (
  `id`            int(11)       NOT NULL AUTO_INCREMENT,
  `user_id`       int(11)       NOT NULL,
  `title`         varchar(255)  NOT NULL,
  `provider`      varchar(255)  DEFAULT NULL,
  `category`      varchar(100)  DEFAULT NULL,
  `activity_date` date          DEFAULT NULL,
  `units`         int(11)       NOT NULL DEFAULT 1,
  `supporting_doc` text         DEFAULT NULL,
  `status`        enum('pending','approved','rejected') NOT NULL DEFAULT 'pending',
  `notes`         text          DEFAULT NULL,
  `reviewed_by`   int(11)       DEFAULT NULL,
  `reviewed_at`   timestamp     NULL DEFAULT NULL,
  `deleted_at`    timestamp     NULL DEFAULT NULL,
  `created_at`    timestamp     NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `idx_user_id`   (`user_id`),
  KEY `idx_status`    (`status`),
  CONSTRAINT `cpd_submissions_ibfk_1` FOREIGN KEY (`user_id`)      REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `cpd_submissions_ibfk_2` FOREIGN KEY (`reviewed_by`)  REFERENCES `users` (`id`) ON DELETE SET NULL
) 