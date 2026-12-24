# Tools and Technologies

This document records the tools and technologies planned for the Social Media Analytics project, along with the purpose of each one.

> **Status:** Proposed technology stack. Tools will be installed and used as the project reaches each development stage. This document does not claim that the application has already been implemented.

## 1. Planned Technology Stack

| Area | Tool / Technology | Purpose |
|---|---|---|
| Frontend | HTML5 | Build the structure of the web pages |
| Frontend | CSS3 | Style the pages and make the dashboard readable |
| Frontend | JavaScript | Handle form interactions and display data in the browser |
| Backend | Java | Implement application logic and analytics calculations |
| Backend framework | Spring Boot | Build backend services and REST APIs |
| Database | MySQL | Store post details and social-media metrics |
| Database tool | MySQL Workbench | Create and inspect database tables and run SQL queries |
| Charts | Chart.js | Display metrics and comparisons using charts |
| Build tool | Maven | Manage Java dependencies and build the backend |
| API testing | Postman | Test backend REST API requests and responses |
| Version control | Git | Track source-code changes |
| Code hosting | GitHub | Store the project and publish progress |
| IDE / Editor | Eclipse IDE or Visual Studio Code | Write and manage project code |
| Design / diagrams | diagrams.net (draw.io) | Create architecture, workflow, and database diagrams |
| Browser | Google Chrome or another modern browser | Run and test the web application |

## 2. Data Source for the First Version

The first version will use sample social-media data entered through a form or imported from a CSV file. This allows the team to develop and test the analytics workflow without depending on live platform API access.

Possible sample fields:
- Platform name
- Post ID or reference
- Post type (image, video, reel, etc.)
- Date published
- Likes
- Comments
- Shares
- Saves, if available
- Reach
- Impressions or views, depending on the selected platform

The final fields and metric definitions will be confirmed during requirement analysis.

## 3. Possible Future Integration

Official social-media APIs may be considered in a later phase, subject to platform support, account eligibility, permissions, and access requirements. Live API integration is **not** required for the initial prototype and is not being claimed as completed.

## 4. Why This Stack?

- HTML, CSS, and JavaScript provide a straightforward way to build the user interface.
- Java and Spring Boot provide a structured backend for processing data and exposing APIs.
- MySQL provides relational storage for posts and their metrics.
- Chart.js helps present analytics in a visual format.
- Git and GitHub make it possible to track changes and show genuine development progress.

## 5. Setup Checklist

Update the status only after each tool is actually installed or configured.

| Tool | Status |
|---|---|
| Java JDK | Planned |
| Eclipse IDE / Visual Studio Code | Planned |
| Spring Boot project | Planned |
| MySQL Server | Planned |
| MySQL Workbench | Planned |
| Node.js (only if needed for frontend tooling) | Optional / To be decided |
| Postman | Planned |
| Git | Existing / verify configuration |
| GitHub repository | Created |
| diagrams.net | Planned |

## 6. Development Notes

1. Confirm the project requirements before finalizing the stack.
2. Start with sample data and a working local prototype.
3. Build and test one module at a time.
4. Record actual installation, configuration, implementation, and testing progress in the execution tracker.
5. Add screenshots only when they show genuine work completed by the project team.
