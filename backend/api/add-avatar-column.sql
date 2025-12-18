-- Add selected_avatar column to users table
-- Run this SQL command to add avatar selection functionality

ALTER TABLE users 
ADD COLUMN selected_avatar INT DEFAULT 1 AFTER auth_token;
