# JWT Authentication Quick Reference

## 🔐 Key Files

| File | Purpose |
|------|---------|
| `models/User.java` | User entity with roles |
| `repositories/UserRepository.java` | Database queries for users |
| `security/JwtTokenProvider.java` | Token generation & validation |
| `security/JwtAuthenticationFilter.java` | Intercepts requests, validates tokens |
| `security/CustomUserDetailsService.java` | Loads users for Spring Security |
| `controllers/AuthController.java` | Register & login endpoints |
| `SecurityConfig.java` | Security configuration with JWT |

## 🚀 Quick Start

### Start Application
```bash
mvn spring-boot:run
```

### Register New User
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "email": "admin@example.com",
    "password": "Admin@123"
  }'
```

### Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "Admin@123"
  }'
```

Response (save the `token` value):
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "username": "admin",
  "email": "admin@example.com"
}
```

### Create Service (Admin Only)
```bash
curl -X POST http://localhost:8080/api/services \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "title": "IoT Solutions",
    "description": "Smart device management",
    "icon": "chip",
    "features": ["Real-time", "Scalable"]
  }'
```

## 📋 Endpoints Summary

### Public Endpoints (No Token Required)
```
GET    /api/services
GET    /api/services/{id}
GET    /api/projects
GET    /api/projects/{id}
GET    /api/team
GET    /api/team/{id}
GET    /api/testimonials
GET    /api/testimonials/{id}
POST   /api/contact
```

### Authentication Endpoints (Public)
```
POST   /api/auth/register
POST   /api/auth/login
```

### Protected Endpoints (Admin Only - Token Required)
```
POST   /api/services
PUT    /api/services/{id}
DELETE /api/services/{id}

POST   /api/projects
PUT    /api/projects/{id}
DELETE /api/projects/{id}

POST   /api/team
PUT    /api/team/{id}
DELETE /api/team/{id}

POST   /api/testimonials
PUT    /api/testimonials/{id}
DELETE /api/testimonials/{id}

GET    /api/contact/messages
DELETE /api/contact/messages/{id}
```

## 🔑 Configuration

In `application.properties`:
```properties
# JWT Settings (set via environment variables in production)
jwt.secret=your-secret-key-min-32-chars
jwt.expiration=86400000

# Database (PostgreSQL)
spring.datasource.url=jdbc:postgresql://localhost:5432/katek_db
spring.datasource.username=postgres
spring.datasource.password=ranim123

# JPA/Hibernate
spring.jpa.hibernate.ddl-auto=update
```

## 🧪 Testing

### Run All Tests
```bash
mvn test
```

### Expected Results
```
Tests run: 4, Failures: 0, Errors: 0, Skipped: 0
```

## 📦 Build & Deploy

### Build JAR
```bash
mvn clean package -DskipTests
```

### Run JAR
```bash
java -jar target/katek-website-0.0.1-SNAPSHOT.jar
```

### With Environment Variables (Production)
```bash
export JWT_SECRET="your-production-secret-min-32-chars"
export JWT_EXPIRATION=86400000
export DB_PASSWORD="your-secure-db-password"
java -jar target/katek-website-0.0.1-SNAPSHOT.jar
```

## 🛡️ Security Checklist

- ✅ Passwords hashed with BCrypt
- ✅ JWT tokens with 24-hour expiration
- ✅ Role-based access control (ADMIN/USER)
- ✅ Bearer token validation on protected endpoints
- ✅ Unique username & email constraints
- ✅ Proper HTTP status codes (401, 403)
- ✅ CORS configured for development frontends

## 🚨 Common Issues & Solutions

### Issue: "Invalid username or password" on login
**Solution**: Register a user first with `/api/auth/register`, then login

### Issue: 401 Unauthorized on protected endpoint
**Solution**: Include valid JWT token in Authorization header:
```bash
Authorization: Bearer <your_jwt_token>
```

### Issue: Token expired
**Solution**: Login again to get a new token. Current expiration is 24 hours.

### Issue: 403 Forbidden on admin endpoint
**Solution**: User needs ROLE_ADMIN. Currently, registration creates ROLE_USER. You need to manually update the user in database to add ROLE_ADMIN, or implement a separate admin registration endpoint.

## 📚 Next Steps

1. Implement **refresh token** mechanism for extended sessions
2. Add **email verification** for new registrations
3. Implement **password reset** functionality
4. Add **rate limiting** to prevent brute force
5. Create **admin user seeding** script
6. Implement **audit logging** for admin actions
7. Add **2FA (Two-Factor Authentication)** support
8. Integrate with **frontend** (React/Vue/Angular)

## 🔗 Related Documentation

- See [JWT_IMPLEMENTATION.md](JWT_IMPLEMENTATION.md) for detailed implementation guide
- See [SECURITY_PLAN.md](SECURITY_PLAN.md) for security assessment and roadmap
