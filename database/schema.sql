-- ========================================================
-- Interview Task Database Schema
-- Database: interview_db
-- ========================================================

CREATE DATABASE IF NOT EXISTS interview_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE interview_db;

-- --------------------------------------------------------
-- Table: auth_user
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `auth_user` (
  `id`         INT(11) UNSIGNED NOT NULL AUTO_INCREMENT,
  `email`      VARCHAR(191)     NOT NULL,
  `first_name` VARCHAR(100)     NOT NULL,
  `last_name`  VARCHAR(100)     NOT NULL,
  `password`   VARCHAR(255)     NOT NULL,
  `phone`      VARCHAR(20)      DEFAULT NULL,
  `is_active`  TINYINT(1)       NOT NULL DEFAULT 1,
  `created_at` DATETIME         DEFAULT NULL,
  `updated_at` DATETIME         DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: teachers
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `teachers` (
  `id`              INT(11) UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id`         INT(11) UNSIGNED NOT NULL,
  `university_name` VARCHAR(255)     NOT NULL,
  `gender`          ENUM('male','female','other') NOT NULL,
  `year_joined`     YEAR             NOT NULL,
  `subject`         VARCHAR(100)     DEFAULT NULL,
  `qualification`   VARCHAR(100)     DEFAULT NULL,
  `bio`             TEXT             DEFAULT NULL,
  `created_at`      DATETIME         DEFAULT NULL,
  `updated_at`      DATETIME         DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `user_id` (`user_id`),
  CONSTRAINT `fk_teachers_user`
    FOREIGN KEY (`user_id`) REFERENCES `auth_user` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Sample Data
-- Passwords are bcrypt of "password123"
-- --------------------------------------------------------
INSERT INTO `auth_user` (`email`, `first_name`, `last_name`, `password`, `phone`, `is_active`, `created_at`, `updated_at`) VALUES
('admin@school.com',   'Admin',   'User',    '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '9876543210', 1, NOW(), NOW()),
('riya.sharma@uni.com','Riya',    'Sharma',  '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '9123456780', 1, NOW(), NOW()),
('arjun.v@college.edu','Arjun',   'Verma',   '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '9012345678', 1, NOW(), NOW()),
('priya.m@iit.ac.in',  'Priya',   'Mehta',   '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '8901234567', 1, NOW(), NOW()),
('kiran.r@bits.edu',   'Kiran',   'Rao',     '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '7890123456', 1, NOW(), NOW());

INSERT INTO `teachers` (`user_id`, `university_name`, `gender`, `year_joined`, `subject`, `qualification`, `bio`, `created_at`, `updated_at`) VALUES
(2, 'Delhi University',        'female', 2018, 'Mathematics',    'Ph.D Mathematics',       'Expert in applied mathematics with 10+ years of teaching.', NOW(), NOW()),
(3, 'IIT Bombay',              'male',   2015, 'Computer Science','M.Tech CS',             'Passionate about algorithms and distributed systems.',       NOW(), NOW()),
(4, 'BITS Pilani',             'female', 2020, 'Physics',        'Ph.D Physics',           'Researcher in quantum computing and photonics.',             NOW(), NOW()),
(5, 'NIT Trichy',              'male',   2019, 'Electronics',    'M.E. Electronics',       'Specializes in VLSI design and embedded systems.',           NOW(), NOW());
