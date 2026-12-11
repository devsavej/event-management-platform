Event Management & Registration Platform

A backend application for managing events and participant registrations, built using Java and Spring Boot.

Technologies Used

- Java 17
- Spring Boot
- Spring Data JPA
- Spring Security
- JWT Authentication
- MySQL
- Maven
- Hibernate
- Postman

Features Implemented

Organization

- Organization registration
- Secure password encryption using BCrypt
- Organization login
- JWT-based authentication

Event Management

- Create events
- View organization events
- View event by ID
- Update events
- Delete events
- Publish and unpublish events
- Public published-events API

Participant Management

- Public participant registration
- Unique registration ID generation
- Duplicate registration prevention
- Event capacity validation
- View event participants
- Search participants by name or email

Security

- JWT authentication
- Protected organizer APIs
- Public registration APIs
- Environment-based secret configuration
- DTO-based API responses

Project Setup

1. Clone the repository.
2. Create a MySQL database named "event_platform".
3. Configure the environment variables using ".env.example" as a reference.
4. Open the project in IntelliJ IDEA.
5. Run "EventPlatformApplication.java".

Environment Variables

Configure these variables before starting the application:

- "DB_URL"
- "DB_USERNAME"
- "DB_PASSWORD"
- "JWT_SECRET"

Never commit actual credentials or secrets.

API Base URL

"http://localhost:8080"

Main API Endpoints

Method| Endpoint| Description
POST| "/api/organizations/register"| Register organization
POST| "/api/organizations/login"| Organization login
POST| "/api/events"| Create event
GET| "/api/events"| Get organization events
GET| "/api/events/{id}"| Get event details
PUT| "/api/events/{id}"| Update event
DELETE| "/api/events/{id}"| Delete event
PATCH| "/api/events/{id}/publish"| Publish event
PATCH| "/api/events/{id}/unpublish"| Unpublish event
GET| "/api/events/public"| Get published events
POST| "/api/public/events/{eventId}/register"| Register participant
GET| "/api/public/events/{eventId}/participants"| Get participants
GET| "/api/public/events/{eventId}/participants/search?keyword=value"| Search participants

Authentication

Protected endpoints require:

"Authorization: Bearer YOUR_JWT_TOKEN"

Public endpoints do not require authentication.

Database

MySQL database: "event_platform"

Tables are generated and updated through JPA/Hibernate.

Current Limitations

- Advanced ticket category management is not implemented.
- Advanced dynamic registration form builder is not implemented.
- Email notifications and QR tickets are not implemented.
- Frontend and deployment status should be updated before submission.

Developer

Java Backend Development Project