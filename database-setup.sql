-- Gamblers Paradise Database Setup Script
-- Run this script to create a local MySQL database for development

-- Create the database
CREATE DATABASE IF NOT EXISTS gamblers_paradise_local_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE gamblers_paradise_local_db;

-- Users table - stores user credentials
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    selected_avatar INT DEFAULT 1,
    auth_token VARCHAR(255) DEFAULT 'x',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_username (username),
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Auth table - stores authentication tokens
CREATE TABLE IF NOT EXISTS auth (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL,
    username VARCHAR(50) NOT NULL,
    auth_token VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_username (username),
    INDEX idx_auth_token (auth_token)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Balance table - stores user balances
CREATE TABLE IF NOT EXISTS balance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL,
    balance DECIMAL(10, 2) DEFAULT 100.00,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Stats table - stores user game statistics
CREATE TABLE IF NOT EXISTS stats_table (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    lifeWin DECIMAL(10, 2) DEFAULT 0,
    lifeLost DECIMAL(10, 2) DEFAULT 0,
    BlackJPlayed INT DEFAULT 0,
    DicePlayed INT DEFAULT 0,
    SlotsPlayed INT DEFAULT 0,
    PokerPlayed INT DEFAULT 0,
    RoulettePlayed INT DEFAULT 0,
    biggestWin DECIMAL(10, 2) DEFAULT 0,
    biggestLoss DECIMAL(10, 2) DEFAULT 0,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Blackjack data table - stores blackjack game state
CREATE TABLE IF NOT EXISTS blackjack_data (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    bet DECIMAL(10, 2) DEFAULT 0,
    dealer_faceup INT DEFAULT 0,
    dealer_facedown INT DEFAULT 0,
    player_cards TEXT,
    dealer_extra_cards TEXT,
    result_message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Shop data table - stores user shop items
CREATE TABLE IF NOT EXISTS shop_data (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    item1 INT DEFAULT 0,
    item2 INT DEFAULT 0,
    item3 INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Password resets table - stores password reset tokens
CREATE TABLE IF NOT EXISTS test_password_resets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL,
    token VARCHAR(255) NOT NULL,
    expires_at DATETIME NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_token (token),
    INDEX idx_expires_at (expires_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert sample test data (optional)
-- Password for all test users is: Test123!
INSERT INTO users (email, username, password, selected_avatar, auth_token) VALUES
('test1@buffalo.edu', 'testuser1', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 1, 'test_token_1'),
('test2@buffalo.edu', 'testuser2', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 2, 'test_token_2')
ON DUPLICATE KEY UPDATE email=email;

INSERT INTO auth (email, username, auth_token) VALUES
('test1@buffalo.edu', 'testuser1', 'test_token_1'),
('test2@buffalo.edu', 'testuser2', 'test_token_2')
ON DUPLICATE KEY UPDATE email=email;

INSERT INTO balance (username, email, balance) VALUES
('testuser1', 'test1@buffalo.edu', 1000.00),
('testuser2', 'test2@buffalo.edu', 1500.00)
ON DUPLICATE KEY UPDATE username=username;

INSERT INTO stats_table (username, lifeWin, lifeLost, BlackJPlayed, DicePlayed, SlotsPlayed, PokerPlayed, RoulettePlayed, biggestWin, biggestLoss) VALUES
('testuser1', 0, 0, 0, 0, 0, 0, 0, 0, 0),
('testuser2', 0, 0, 0, 0, 0, 0, 0, 0, 0)
ON DUPLICATE KEY UPDATE username=username;

INSERT INTO blackjack_data (username, bet, dealer_faceup, dealer_facedown, player_cards, dealer_extra_cards, result_message) VALUES
('testuser1', 0, 0, 0, '', '', ''),
('testuser2', 0, 0, 0, '', '', '')
ON DUPLICATE KEY UPDATE username=username;

INSERT INTO shop_data (username, item1, item2, item3) VALUES
('testuser1', 0, 0, 0),
('testuser2', 0, 0, 0)
ON DUPLICATE KEY UPDATE username=username;

-- Display success message
SELECT 'Database setup completed successfully!' AS Status;
SELECT 'Test users created:' AS Info;
SELECT username, email FROM users WHERE username LIKE 'testuser%';
