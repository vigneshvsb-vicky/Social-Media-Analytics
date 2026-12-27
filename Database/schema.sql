-- Social Media Analytics
-- Database schema
-- Run this script in MySQL Workbench.

CREATE DATABASE IF NOT EXISTS social_media_analytics;
USE social_media_analytics;

CREATE TABLE IF NOT EXISTS posts (
    post_id INT AUTO_INCREMENT PRIMARY KEY,
    platform VARCHAR(50) NOT NULL,
    post_type VARCHAR(50),
    caption VARCHAR(255),
    published_date DATE,
    likes INT DEFAULT 0,
    comments INT DEFAULT 0,
    shares INT DEFAULT 0,
    saves INT DEFAULT 0,
    reach INT DEFAULT 0,
    impressions INT DEFAULT 0
);
