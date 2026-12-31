A comprehensive Enterprise Resource Planning (ERP) backend system built with Spring Boot, Spring Security, JWT authentication, and PostgreSQL database.

Prerequisites
- Java 17 or higher
- Maven 3.6 or higher
- PostgreSQL database

Installation

1. Clone the repository
2. Create a PostgreSQL database named `orakris`
3. Update database configuration in `application.properties` if needed
4. Build and run the application:

```bash
mvn clean install
mvn spring-boot:run
```
The application will start on port 8080.

Features

User Authentication & Authorization
  - JWT-based authentication
  - Role-based access control (Admin/User)

Employee Management
  - Comprehensive employee profile management
  - Personal, employment, and banking details storage
  - Emergency contact information
  - Department and manager hierarchy
