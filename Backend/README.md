# Backend – Social Media Analytics

Spring Boot REST API for the Social Media Analytics project. The backend connects to the MySQL database and exposes post data through REST endpoints.

## Technology stack

- Java 25
- Spring Boot 4.2.1
- Maven Wrapper
- Spring Web MVC
- Spring Data JPA
- MySQL 8
- Jakarta Validation

## Project structure

```text
Backend/
├── .mvn/
│   └── wrapper/
│       └── maven-wrapper.properties
├── src/
│   └── main/
│       ├── java/com/socialmedia/social_media_analytics/
│       │   ├── SocialMediaAnalyticsApplication.java
│       │   ├── controller/
│       │   │   └── PostController.java
│       │   ├── entity/
│       │   │   └── Post.java
│       │   └── repository/
│       │       └── PostRepository.java
│       └── resources/
│           └── application-example.properties
├── .gitignore
├── mvnw
├── mvnw.cmd
└── pom.xml
```

## Database setup

1. Install and start MySQL Server.
2. Create the database named `social_media_analytics`.
3. Run the SQL scripts in the repository's `Database/` folder in this order:
   - `schema.sql`
   - `sample-data.sql`

The sample records are demonstration data, not live social-media data.

## Local configuration

Create your own local file:

`src/main/resources/application.properties`

Use the example configuration in `src/main/resources/application-example.properties`. Set your database password through the `DB_PASSWORD` environment variable.

For Windows PowerShell, set it in the terminal before starting the app:

```powershell
$env:DB_PASSWORD="your-local-mysql-password"
```

Do not upload your local `application.properties`, database password, or other credentials to GitHub. The local configuration file is excluded by `.gitignore`.

## Run the backend

Open PowerShell in the `Backend` directory and run:

```powershell
.\mvnw.cmd spring-boot:run
```

The application runs at:

`http://localhost:8080`

## Available API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/posts` | Returns all posts from the database |

Test the endpoint in a browser or API client:

`http://localhost:8080/api/posts`

The GET endpoint was tested locally and successfully returned the three sample post records from MySQL.

## Current implementation

- Spring Boot application entry point
- `Post` JPA entity mapped to the `posts` table
- `PostRepository` using Spring Data JPA
- `PostController` exposing the GET `/api/posts` endpoint
- MySQL connection configured through an environment variable
