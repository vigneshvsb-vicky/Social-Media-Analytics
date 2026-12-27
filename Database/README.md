# Database

This folder contains the SQL scripts for the Social Media Analytics project.

## Files

- `schema.sql` — creates the `social_media_analytics` database and the `posts` table.
- `sample-data.sql` — inserts three demonstration social media posts.
- `analytics.sql` — calculates engagement rate for each post.

## Run order

1. Open MySQL Workbench and connect to your local MySQL Server.
2. Open and execute `schema.sql`.
3. Open and execute `sample-data.sql`.
4. Open and execute `analytics.sql` to view engagement-rate results.

## Engagement rate formula

```
(likes + comments + shares + saves) / reach * 100
```

The included records are sample data for development and testing. They are not live data retrieved from Instagram, Facebook, or another social platform.

## Important

The actual MySQL database files remain on the local MySQL Server. This repository stores the SQL scripts needed to recreate the database and reproduce the sample analytics.
