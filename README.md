# Social Media Analytics

A data-driven Social Media Analytics and Insights Platform built to analyze post performance, compare social-media platforms, and generate downloadable reports.

## Project Overview

Social Media Analytics is a full-stack web application that presents social-media post metrics through an interactive dashboard. The current implementation retrieves post data from a MySQL database through a Spring Boot REST API and displays analytics in a browser-based frontend.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | HTML, CSS, JavaScript, Chart.js |
| Backend | Java, Spring Boot, Spring Data JPA |
| Database | MySQL |
| Build Tool | Maven |
| API | REST API |

## Implemented Features

- Overall analytics: total posts, likes, comments, reach, and engagement rate.
- Platform-wise analytics for Instagram and Facebook.
- Platform filter and date-range filter with reset option.
- Top-performing post identification.
- Engagement comparison across platforms.
- Best-performing platform identification.
- Analytics summary including total engagements, average likes, average reach, and total shares.
- Visual reports using Chart.js (bar, doughnut, and date-wise line charts).
- Recent posts table with per-post engagement rate.
- Export filtered analytics data as CSV and Excel-compatible report.

## Engagement Rate

The dashboard calculates engagement rate using:

`Engagement Rate = ((Likes + Comments + Shares) / Reach) * 100`

If reach is zero, the application returns 0% to avoid division by zero.

## Project Structure

```text
Social-Media-Analytics/
├── Backend/
│   ├── .mvn/
│   ├── src/
│   ├── pom.xml
│   ├── mvnw
│   ├── mvnw.cmd
│   └── README.md
├── Database/
│   ├── schema.sql
│   ├── sample-data.sql
│   ├── analytics.sql
│   └── README.md
├── Documentation/
├── Project-Planning/
├── Daily-Progress/
└── README.md
```

The frontend source files are being organized for the repository and will be added after the final tested versions are confirmed.

## Setup Overview

1. Install Java, Maven (or use the included Maven Wrapper), and MySQL.
2. Create the database and tables using the SQL scripts in the `Database/` folder.
3. Configure the database connection locally using the safe example in `Backend/src/main/resources/application-example.properties`.
4. Set the `DB_PASSWORD` environment variable in your terminal. Do not commit real credentials.
5. Start the Spring Boot application from the backend project directory.
6. Open the frontend in a local development server and use the dashboard to view analytics.

For detailed backend instructions, see [Backend README](Backend/README.md). For database setup, see [Database README](Database/README.md).

## Current Project Status

Backend API and MySQL integration have been tested locally. The frontend dashboard features, charts, filters, engagement calculations, and CSV/Excel-compatible exports have also been tested locally. Final frontend source files and screenshots are pending addition to this repository.

## Security Notes

- Keep database passwords and other secrets in local environment variables.
- Do not commit `application.properties` containing real credentials or any `.env` files.
- Use `application-example.properties` as a configuration template.

## Future Improvements

- Refine the dashboard with a professional navigation layout and platform branding.
- Add project screenshots and a complete frontend folder.
- Improve reporting and usability based on further testing.
