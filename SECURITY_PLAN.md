# KaTEK Security Assessment & Plan

## 🔴 Current Security Gaps

### Critical Issues
1. **No Authentication** ❌
   - All endpoints are publicly accessible
   - Anyone can create, update, delete services/projects/team/testimonials
   - Contact form submissions aren't protected

2. **No Authorization (RBAC)** ❌
   - No role-based access control (admin vs public user)
   - No distinction between read-only and write operations
   - Admin endpoints exposed to public

3. **Hardcoded Secrets** ❌
   - Database password in `application.properties` (`ranim123`)
   - API configuration exposed in source code
   - No environment variable management

4. **No HTTPS Enforcement** ⚠️
   - Data transmitted in plaintext (dev environment)
   - Credentials at risk during transmission

5. **CSRF Protection Disabled** ❌
   - Currently disabled: `.csrf().disable()`
   - Vulnerable to cross-site request forgery

6. **No Rate Limiting** ❌
   - No protection against DDoS or brute force attacks
   - Unlimited API requests per user

7. **Input Validation** ✅ (Partially done)
   - DTOs have validation annotations
   - SQL injection protected (JPA parameterized queries)
   - But: No file upload protection, no size limits

8. **Logging & Monitoring** ❌
   - No audit logs for who did what and when
   - No security event logging

---

## 🛡️ Recommended Security Implementation Plan

### Phase 1: Authentication & Authorization (Priority 1)

**Implement JWT Token-Based Auth**

1. Add JWT dependency
2. Create `User` entity with roles
3. Implement `AuthController` with login/register endpoints
4. Create JWT token provider and filter
5. Secure all POST/PUT/DELETE endpoints with `@PreAuthorize`

**Endpoints**:
```
POST   /api/auth/register  - Register new admin user
POST   /api/auth/login     - Login and get JWT token
POST   /api/auth/refresh   - Refresh expired token
GET    /api/auth/validate  - Validate token
```

**Protected Endpoints** (admin only):
```
POST   /api/services       (admin required)
PUT    /api/services/:id   (admin required)
DELETE /api/services/:id   (admin required)
POST   /api/projects       (admin required)
PUT    /api/projects/:id   (admin required)
DELETE /api/projects/:id   (admin required)
...same for team and testimonials
```

**Public Endpoints** (read-only):
```
GET    /api/services       (public)
GET    /api/services/:id   (public)
GET    /api/projects       (public)
GET    /api/projects/:id   (public)
GET    /api/team           (public)
GET    /api/team/:id       (public)
GET    /api/testimonials   (public)
GET    /api/testimonials/:id (public)
POST   /api/contact        (public - with email validation)
```

---

### Phase 2: Configuration Management (Priority 2)

**Move Secrets to Environment Variables**

Replace in `application.properties`:
```properties
# ❌ Current (insecure)
spring.datasource.password=ranim123

# ✅ Better
spring.datasource.password=${DB_PASSWORD}
spring.datasource.username=${DB_USER}

# Add JWT secret
jwt.secret=${JWT_SECRET}
jwt.expiration=${JWT_EXPIRATION:86400000}

# Add server configuration
server.ssl.enabled=${SSL_ENABLED:false}
server.ssl.key-store=${SSL_KEYSTORE_PATH}
server.ssl.key-store-password=${SSL_KEYSTORE_PASSWORD}
```

**Development Setup**:
```bash
export DB_PASSWORD=ranim123
export DB_USER=postgres
export JWT_SECRET=your-super-secret-jwt-key-min-32-chars
```

---

### Phase 3: HTTPS & Transport Security (Priority 3)

**Enable HTTPS**:
```properties
server.ssl.enabled=true
server.ssl.key-store=classpath:keystore.p12
server.ssl.key-store-password=${SSL_PASSWORD}
server.ssl.key-store-type=PKCS12
```

**HSTS Header** (HTTP Strict Transport Security):
```java
http.headers().frameOptions().deny()
    .and().headers().xssProtection()
    .and().headers().contentSecurityPolicy(...)
```

**Security Headers**:
- X-Content-Type-Options: nosniff
- X-Frame-Options: DENY
- X-XSS-Protection: 1; mode=block
- Strict-Transport-Security: max-age=31536000; includeSubDomains

---

### Phase 4: Rate Limiting & DDoS Protection (Priority 4)

**Add Spring Cloud Config + Bucket4j**:

```java
@Configuration
public class RateLimitConfig {
    @Bean
    public RateLimiter rateLimiter() {
        // 100 requests per minute per IP
        return RateLimiter.builder()
            .requestsPerMinute(100)
            .build();
    }
}
```

**Apply to controllers**:
```java
@RateLimited
@GetMapping("/api/services")
public List<Service> list() { ... }
```

---

### Phase 5: Audit Logging (Priority 5)

**Log all sensitive operations**:

```java
@Aspect
@Component
public class AuditLogger {
    @Before("@annotation(Auditable)")
    public void audit(JoinPoint jp) {
        // Log: timestamp, user, action, resource, result
        logger.info("User {} performed {} on {}", 
            getCurrentUser(), jp.getSignature().getName(), jp.getTarget());
    }
}
```

**Audit table**:
```sql
CREATE TABLE audit_logs (
    id BIGINT PRIMARY KEY,
    user_id BIGINT,
    action VARCHAR(50),
    resource VARCHAR(100),
    timestamp DATETIME,
    status VARCHAR(20),
    ip_address VARCHAR(45)
);
```

---

## 🔐 Database Security

**Current**: Raw password in properties ❌

**Better**:
```properties
# Use environment variables
spring.datasource.password=${DB_PASSWORD}

# Use AWS Secrets Manager or Vault
spring.datasource.password=vault:secret/database/password
```

**PostgreSQL Security**:
```sql
-- Create restricted user
CREATE USER api_user WITH PASSWORD 'strong_random_password';
GRANT SELECT, INSERT, UPDATE ON services TO api_user;
GRANT SELECT, INSERT, UPDATE ON projects TO api_user;
GRANT SELECT, INSERT, UPDATE, DELETE ON contact_messages TO api_user;

-- Revoke dangerous privileges
REVOKE ALL ON database katek_db FROM PUBLIC;
```

---

## 📋 Quick Security Checklist

| Item | Current | Goal | Priority |
|------|---------|------|----------|
| Authentication | ❌ None | ✅ JWT | P1 |
| Authorization | ❌ None | ✅ RBAC | P1 |
| HTTPS | ❌ No | ✅ Yes | P3 |
| CSRF Token | ❌ Disabled | ✅ Enabled | P2 |
| Rate Limiting | ❌ No | ✅ Yes | P4 |
| Audit Logs | ❌ No | ✅ Yes | P5 |
| Secrets Management | ❌ Hardcoded | ✅ Env vars | P2 |
| SQL Injection | ✅ Safe | ✅ JPA | ✓ |
| Input Validation | ✅ DTOs | ✅ Yes | ✓ |
| CORS | ✅ Configured | ✅ Dev setup | ✓ |
| Error Messages | ⚠️ Basic | ✅ Structured | P2 |

---

## 🚀 Implementation Roadmap

### Week 1: JWT Authentication
```
Day 1-2: Add JWT dependency, create User entity & repository
Day 3-4: Implement AuthController with login/register
Day 5: Add JWT filter and secure endpoints
```

### Week 2: Secrets & Configuration
```
Day 1-2: Move to environment variables
Day 3: Add docker-compose with secure DB setup
Day 4-5: Test with CI/CD pipeline
```

### Week 3: HTTPS & Headers
```
Day 1-2: Generate SSL certificate
Day 3: Configure HTTPS in Spring
Day 4-5: Add security headers
```

### Week 4: Rate Limiting & Audit
```
Day 1-2: Implement rate limiting
Day 3: Add audit logging
Day 4-5: Test and document
```

---

## 📝 Sample Implementation: JWT Login

**Request**:
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "password123"
  }'
```

**Response**:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": 86400,
  "user": {
    "id": 1,
    "username": "admin",
    "roles": ["ADMIN"]
  }
}
```

**Using Token**:
```bash
curl -X POST http://localhost:8080/api/services \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -d '{
    "title": "New Service",
    "description": "..."
  }'
```

---

## ⚠️ DO NOT in Production

- ❌ Disable CSRF protection
- ❌ Store secrets in code/properties
- ❌ Use default credentials
- ❌ Disable HTTPS
- ❌ Allow all CORS origins
- ❌ Log sensitive data (passwords, tokens)
- ❌ Expose stack traces to clients
- ❌ Use predictable IDs (use UUIDs)

---

## ✅ DO in Production

- ✅ Enable HTTPS/TLS
- ✅ Use environment variables for secrets
- ✅ Implement JWT or OAuth2
- ✅ Enable CSRF protection
- ✅ Enable CORS only for trusted origins
- ✅ Implement rate limiting
- ✅ Add audit logging
- ✅ Use strong passwords (min 16 chars)
- ✅ Implement intrusion detection
- ✅ Regular security audits
- ✅ Keep dependencies updated
- ✅ Use WAF (Web Application Firewall)

---

## 📚 Dependencies to Add

```xml
<!-- JWT -->
<dependency>
    <groupId>io.jsonwebtoken</groupId>
    <artifactId>jjwt-api</artifactId>
    <version>0.12.3</version>
</dependency>

<!-- Rate Limiting -->
<dependency>
    <groupId>com.github.vladimir-bukhtoyarov</groupId>
    <artifactId>bucket4j-core</artifactId>
    <version>7.6.0</version>
</dependency>

<!-- Encryption -->
<dependency>
    <groupId>org.springframework.security</groupId>
    <artifactId>spring-security-crypto</artifactId>
</dependency>
```

---

## 🎯 Immediate Actions Needed

1. **MOVE DATABASE PASSWORD OUT OF CODE** ⚠️
   ```properties
   spring.datasource.password=${DB_PASSWORD:ranim123}
   ```
   Then: `export DB_PASSWORD=your_actual_password`

2. **ENABLE CSRF PROTECTION**
   ```java
   // Remove this line:
   .csrf().disable()
   ```

3. **ENABLE HTTPS FOR PRODUCTION**

4. **CREATE ADMIN USER SETUP SCRIPT**

5. **ROTATE DATABASE CREDENTIALS**

---

**Recommendation**: Start with **Phase 1 (JWT Authentication)** this week. It's the most critical and will solve 80% of security issues.

Want me to implement JWT authentication now? 🔐
