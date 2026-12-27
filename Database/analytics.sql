-- Engagement rate analytics
-- Formula used:
-- (likes + comments + shares + saves) / reach * 100
-- NULLIF prevents division by zero.

USE social_media_analytics;

SELECT
    post_id,
    platform,
    caption,
    likes,
    comments,
    shares,
    saves,
    reach,
    ROUND(
        ((likes + comments + shares + saves)
        / NULLIF(reach, 0)) * 100, 2
    ) AS engagement_rate
FROM posts;
