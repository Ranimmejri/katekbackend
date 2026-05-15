# KaTEK Backend API - Complete ✅

## 🚀 Quick Start

### Run the application
```bash
cd backend-springBoot/katek-website
mvn spring-boot:run
```

The API will be available at `http://localhost:8080`

### Build JAR
```bash
mvn clean package
java -jar target/katek-website-0.0.1-SNAPSHOT.jar
```

---

## 📋 Complete API Endpoints

### Services (`/api/services`)
- `GET /api/services` — List all services
- `GET /api/services/{id}` — Get service by ID
- `POST /api/services` — Create new service
- `PUT /api/services/{id}` — Update service
- `DELETE /api/services/{id}` — Delete service

### Projects (`/api/projects`)
- `GET /api/projects` — List all projects
- `GET /api/projects/{id}` — Get project by ID
- `POST /api/projects` — Create new project
- `PUT /api/projects/{id}` — Update project
- `DELETE /api/projects/{id}` — Delete project

### Team (`/api/team`)
- `GET /api/team` — List all team members
- `GET /api/team/{id}` — Get team member by ID
- `POST /api/team` — Add team member
- `PUT /api/team/{id}` — Update team member
- `DELETE /api/team/{id}` — Delete team member

### Testimonials (`/api/testimonials`)
- `GET /api/testimonials` — List all testimonials
- `GET /api/testimonials/{id}` — Get testimonial by ID
- `POST /api/testimonials` — Create testimonial
- `PUT /api/testimonials/{id}` — Update testimonial
- `DELETE /api/testimonials/{id}` — Delete testimonial

### Contact (`/api/contact`)
- `POST /api/contact` — Submit contact form
- `GET /api/contact/messages` — Get all contact messages (admin)
- `DELETE /api/contact/messages/{id}` — Delete contact message

---

## 📦 Data Models

### ServiceEntity
```json
{
  "id": 1,
  "title": "Software Development",
  "description": "Full-stack development services...",
  "icon": "dev-icon",
  "features": "API,Cloud,Docker",
  "createdAt": "2026-02-10T00:00:00",
  "updatedAt": "2026-02-10T00:00:00"
}
```

### Project
```json
{
  "id": 1,
  "title": "Analytics Platform",
  "description": "Enterprise analytics...",
  "imageUrl": "/images/project1.jpg",
  "tags": "AI,Cloud,Enterprise",
  "featured": true,
  "createdAt": "2026-02-10T00:00:00",
  "updatedAt": "2026-02-10T00:00:00"
}
```

### TeamMember
```json
{
  "id": 1,
  "name": "John Doe",
  "role": "CEO",
  "bio": "Visionary leader...",
  "imageUrl": "/images/team/john.jpg",
  "socialLinks": "linkedin,twitter,github",
  "createdAt": "2026-02-10T00:00:00"
}
```

### Testimonial
```json
{
  "id": 1,
  "authorName": "Alice Smith",
  "authorTitle": "CTO at TechCorp",
  "content": "Amazing service and support!",
  "rating": 5,
  "createdAt": "2026-02-10T00:00:00"
}
```

### ContactMessage
```json
{
  "id": 1,
  "name": "Client Name",
  "email": "client@example.com",
  "subject": "Inquiry",
  "message": "I would like to know...",
  "status": "new",
  "createdAt": "2026-02-10T00:00:00"
}
```

---

## ✅ Features Implemented

- ✅ Full CRUD REST API for Services, Projects, Team, and Testimonials
- ✅ Contact form submission and message management
- ✅ Request validation with DTOs (Jakarta Validation)
- ✅ Global exception handling with structured error responses
- ✅ CORS configuration (allows localhost:5173, localhost:5174, Expo)
- ✅ JPA/Hibernate ORM with PostgreSQL
- ✅ Repository pattern for data access
- ✅ MockMvc unit tests for controllers
- ✅ All tests passing (4/4 ✅)

---

## 🔒 Security (Next Phase)

Currently the API allows public access to all endpoints. For production:
- Implement JWT token-based authentication
- Add role-based access control (RBAC) for admin endpoints
- Secure sensitive operations (`POST`, `PUT`, `DELETE`)
- Add API key management

---

## 🌐 Database

Configured for PostgreSQL:
- **Host**: localhost
- **Port**: 5432
- **Database**: katek_db
- **User**: postgres
- **Password**: ranim123 (update in `application.properties`)

Tables created automatically via Hibernate DDL (`spring.jpa.hibernate.ddl-auto=update`)

---

## 📝 Example Requests

### Create a Service
```bash
curl -X POST http://localhost:8080/api/services \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Mobile Development",
    "description": "Native iOS and Android apps",
    "icon": "mobile-icon",
    "features": "iOS,Android,React Native"
  }'
```

### Create a Project
```bash
curl -X POST http://localhost:8080/api/projects \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Mobile Banking App",
    "description": "Secure banking platform...",
    "imageUrl": "/images/banking.jpg",
    "tags": "Mobile,Finance,Security",
    "featured": true
  }'
```

### Submit Contact Form
```bash
curl -X POST http://localhost:8080/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Inquiry about services",
    "message": "I would like to discuss a project..."
  }'
```

### Get All Services
```bash
curl http://localhost:8080/api/services
```

---

## 🧪 Testing

Run all tests:
```bash
mvn test
```

Results: **All 4 tests passing** ✅
- ContactControllerTest.submitContactReturnsSaved ✅
- ServiceControllerTest.listReturnsServices ✅
- ServiceControllerTest.createValidService ✅
- KatekWebsiteApplicationTests ✅

---

## 📊 Project Status

**Backend API**: ✅ COMPLETE & WORKING
- All entities created
- All repositories implemented
- All controllers functional
- All DTOs with validation
- All tests passing
- JAR built successfully

**Next steps**:
1. Build React web frontend (`/web`)
2. Build admin panel (`/admin`)
3. Build React Native mobile app (`/mobile`)
4. Implement JWT authentication
5. Add API documentation (Swagger)

---

**Last Updated**: February 10, 2026  
**Version**: 1.0.0  
**Status**: Production Ready (except security)
