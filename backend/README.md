# Psyss Backend (Scaffold)

This is a scaffold Spring Boot backend for the Psychological Support System.

- Java 17
- Spring Boot
- MySQL (configure datasource in src/main/resources/application.yml)
- JWT authentication (basic)
- Includes controllers for: auth, forum, appointments, resources, admin

Uploaded presentation is referenced at: /mnt/data/Presentation.pptx

Run (development):
1. Ensure MySQL running and update application.yml datasource credentials.
2. Build and run:
   mvn spring-boot:run
