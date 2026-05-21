CREATE TABLE IF NOT EXISTS `elections` (
  `id`          int(11)      NOT NULL AUTO_INCREMENT,
  `title`       varchar(255) NOT NULL,
  `description` text         DEFAULT NULL,
  `start_date`  date         NOT NULL,
  `end_date`    date         NOT NULL,
  `status`      enum('draft','active','closed') NOT NULL DEFAULT 'draft',
  `created_by`  int(11)      DEFAULT NULL,
  `created_at`  timestamp    NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_election_creator` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE IF NOT EXISTS `election_positions` (
  `id`          int(11)      NOT NULL AUTO_INCREMENT,
  `election_id` int(11)      NOT NULL,
  `name`        varchar(100) NOT NULL,
  `max_votes`   int(11)      NOT NULL DEFAULT 1,
  `sort_order`  int(11)      DEFAULT 0,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_position_election` FOREIGN KEY (`election_id`) REFERENCES `elections` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE IF NOT EXISTS `election_candidates` (
  `id`          int(11)      NOT NULL AUTO_INCREMENT,
  `position_id` int(11)      NOT NULL,
  `name`        varchar(255) NOT NULL,
  `specialty`   varchar(100) DEFAULT NULL,
  `track`       varchar(100) DEFAULT NULL,
  `bio`         text         DEFAULT NULL,
  `photo_url`   varchar(500) DEFAULT NULL,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_candidate_position` FOREIGN KEY (`position_id`) REFERENCES `election_positions` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE IF NOT EXISTS `election_votes` (
  `id`           int(11)   NOT NULL AUTO_INCREMENT,
  `election_id`  int(11)   NOT NULL,
  `voter_id`     int(11)   NOT NULL,
  `position_id`  int(11)   NOT NULL,
  `candidate_id` int(11)   NOT NULL,
  `voted_at`     timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `idx_unique_vote` (`election_id`, `voter_id`, `position_id`),
  CONSTRAINT `fk_vote_election`   FOREIGN KEY (`election_id`)  REFERENCES `elections`           (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_vote_voter`      FOREIGN KEY (`voter_id`)     REFERENCES `users`               (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_vote_candidate`  FOREIGN KEY (`candidate_id`) REFERENCES `election_candidates` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
