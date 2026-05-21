CREATE TABLE IF NOT EXISTS `medical_missions` (
  `id`               int(11)       NOT NULL AUTO_INCREMENT,
  `title`            varchar(255)  NOT NULL,
  `description`      text          DEFAULT NULL,
  `full_description` text          DEFAULT NULL,
  `type`             enum('medical_mission','community_service','awareness_drive') NOT NULL DEFAULT 'medical_mission',
  `status`           enum('upcoming','ongoing','completed','cancelled') NOT NULL DEFAULT 'upcoming',
  `mission_date`     date          NOT NULL,
  `location`         varchar(255)  DEFAULT NULL,
  `organizer`        varchar(255)  DEFAULT NULL,
  `services`         json          DEFAULT NULL,
  `volunteers_target` int(11)      DEFAULT 0,
  `patients_served`  int(11)       DEFAULT 0,
  `created_by`       int(11)       DEFAULT NULL,
  `deleted_at`       timestamp     NULL DEFAULT NULL,
  `created_at`       timestamp     NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_mission_created_by` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE IF NOT EXISTS `mission_enrollments` (
  `id`          int(11)   NOT NULL AUTO_INCREMENT,
  `mission_id`  int(11)   NOT NULL,
  `user_id`     int(11)   NOT NULL,
  `enrolled_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `idx_enrollment` (`mission_id`, `user_id`),
  CONSTRAINT `fk_enroll_mission` FOREIGN KEY (`mission_id`) REFERENCES `medical_missions` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_enroll_user`    FOREIGN KEY (`user_id`)    REFERENCES `users` (`id`)            ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
