-- Sample data for Social Media Analytics
-- These are demonstration records, not live platform data.

USE social_media_analytics;

INSERT INTO posts
(platform, post_type, caption, published_date,
 likes, comments, shares, saves, reach, impressions)
VALUES
('Instagram', 'Image', 'New Product', '2026-12-20',
 100, 20, 10, 15, 1000, 1500),
('Instagram', 'Reel', 'New Collection', '2026-12-21',
 300, 50, 40, 30, 2000, 3500),
('Facebook', 'Image', 'Special Offer', '2026-12-22',
 60, 5, 5, 10, 800, 1100);
