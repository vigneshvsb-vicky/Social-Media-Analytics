# Backend – Spring Boot Setup

## Current development status

The Spring Boot backend project has been generated locally and successfully started on the development machine.

Verified local environment:
- Java: 25.0.1 LTS
- Spring Boot: 4.2.1
- Build tool: Maven Wrapper
- Web server: Embedded Apache Tomcat on port 8080
- Database: MySQL 8.0.46
- Database name: social_media_analytics
- JDBC connection: successful
- JPA EntityManagerFactory: initialized successfully

## Dependencies

The project uses:
- Spring Web
- Spring Data JPA
- MySQL Driver
- Validation

## Run locally

From the backend project directory, run:

```powershell
.\mvnw.cmd spring-boot:run
```

The server starts at:

```
http://localhost:8080
```

At this stage, the application startup and MySQL connectivity have been verified. REST endpoints and entity/repository classes are the next implementation tasks.

## Database configuration

Configure the local connection in `src/main/resources/application.properties`:

```properties
spring.application.name=social-media-analytics
spring.datasource.url=jdbc:mysql://localhost:3306/social_media_analytics
spring.datasource.username=root
spring.datasource.password=YOUR_LOCAL_PASSWORD
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.jpa.hibernate.ddl-auto=none
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

Replace `YOUR_LOCAL_PASSWORD` with the password configured on your own machine. Do not commit real passwords or other credentials to GitHub.

## Important

This document records the locally verified setup. The actual Java source project has not yet been committed to this repository. It will be added after the API implementation is created and tested.
