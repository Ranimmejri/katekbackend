# Backend Implementation Guide for Frontend React App

This guide explains how to implement the necessary backend endpoints to support the KaTEK Frontend React Application.

---

## 📋 Required API Endpoints

The frontend expects the following endpoints to be implemented:

### 1. Services Endpoint
**GET** `/api/services`

Returns list of all services.

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "title": "IoT Platform Development",
    "description": "Custom IoT platforms tailored to your business needs",
    "icon": "cloud",
    "features": "Scalable, secure, real-time data processing"
  },
  {
    "id": 2,
    "title": "Smart Device Integration",
    "description": "Seamless integration of IoT devices with existing systems",
    "icon": "cpu",
    "features": "Multi-protocol support, legacy system compatibility"
  }
]
```

**Spring Boot Implementation:**
```java
@RestController
@RequestMapping("/api/services")
@CrossOrigin(origins = "*")
public class ServiceController {
    
    @Autowired
    private ServiceService serviceService;
    
    @GetMapping
    public ResponseEntity<List<ServiceDTO>> getAllServices() {
        List<ServiceDTO> services = serviceService.getAllServices();
        return ResponseEntity.ok(services);
    }
}
```

---

### 2. Projects Endpoint
**GET** `/api/projects`

Returns list of all projects.

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "title": "Smart Factory Automation",
    "description": "Implemented IoT solutions for automated manufacturing with 40% efficiency gain",
    "imageUrl": "/images/project1.jpg",
    "tags": ["IoT", "Manufacturing", "Automation"],
    "featured": true
  },
  {
    "id": 2,
    "title": "Energy Management System",
    "description": "Real-time energy monitoring and optimization platform",
    "imageUrl": "/images/project2.jpg",
    "tags": ["Energy", "IoT", "Analytics"],
    "featured": true
  }
]
```

**Spring Boot Implementation:**
```java
@RestController
@RequestMapping("/api/projects")
@CrossOrigin(origins = "*")
public class ProjectController {
    
    @Autowired
    private ProjectService projectService;
    
    @GetMapping
    public ResponseEntity<List<ProjectDTO>> getAllProjects() {
        List<ProjectDTO> projects = projectService.getAllProjects();
        return ResponseEntity.ok(projects);
    }
}
```

---

### 3. Team Endpoint
**GET** `/api/team`

Returns list of all team members.

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "name": "Ahmed Karim",
    "role": "CEO & Founder",
    "bio": "Visionary leader with 15+ years in IoT technology",
    "imageUrl": "/images/team1.jpg",
    "socialLinks": {
      "linkedin": "https://linkedin.com/in/...",
      "twitter": "https://twitter.com/..."
    }
  }
]
```

**Spring Boot Implementation:**
```java
@RestController
@RequestMapping("/api/team")
@CrossOrigin(origins = "*")
public class TeamController {
    
    @Autowired
    private TeamService teamService;
    
    @GetMapping
    public ResponseEntity<List<TeamMemberDTO>> getTeamMembers() {
        List<TeamMemberDTO> team = teamService.getTeamMembers();
        return ResponseEntity.ok(team);
    }
}
```

---

### 4. Testimonials Endpoint
**GET** `/api/testimonials`

Returns list of all testimonials.

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "authorName": "John Smith",
    "authorTitle": "CEO, TechCorp",
    "content": "KaTEK transformed our manufacturing process with their IoT solutions. Exceptional quality!",
    "rating": 5
  }
]
```

**Spring Boot Implementation:**
```java
@RestController
@RequestMapping("/api/testimonials")
@CrossOrigin(origins = "*")
public class TestimonialController {
    
    @Autowired
    private TestimonialService testimonialService;
    
    @GetMapping
    public ResponseEntity<List<TestimonialDTO>> getTestimonials() {
        List<TestimonialDTO> testimonials = testimonialService.getTestimonials();
        return ResponseEntity.ok(testimonials);
    }
}
```

---

### 5. Contact Endpoint
**POST** `/api/contact`

Submit a contact form message.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Project Inquiry",
  "message": "I'm interested in your IoT services for our manufacturing facility."
}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Project Inquiry",
  "message": "I'm interested in your IoT services...",
  "status": "new",
  "createdAt": "2026-02-10T12:30:00Z"
}
```

**Spring Boot Implementation:**
```java
@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "*")
public class ContactController {
    
    @Autowired
    private ContactService contactService;
    
    @PostMapping
    public ResponseEntity<ContactMessageDTO> submitContact(
            @RequestBody @Valid ContactFormRequest request) {
        ContactMessageDTO saved = contactService.saveMessage(request);
        return ResponseEntity.ok(saved);
    }
}
```

---

## 🗄️ Database Entities (JPA)

### Service Entity
```java
@Entity
@Table(name = "services")
public class Service {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String title;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    private String icon;
    
    @Column(columnDefinition = "TEXT")
    private String features;
    
    @CreationTimestamp
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    private LocalDateTime updatedAt;
}
```

### Project Entity
```java
@Entity
@Table(name = "projects")
public class Project {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String title;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    private String imageUrl;
    
    @Column(columnDefinition = "TEXT")
    private String tags;  // Comma-separated or JSON array
    
    private Boolean featured;
    
    @CreationTimestamp
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    private LocalDateTime updatedAt;
}
```

### TeamMember Entity
```java
@Entity
@Table(name = "team_members")
public class TeamMember {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String name;
    
    @Column(nullable = false)
    private String role;
    
    @Column(columnDefinition = "TEXT")
    private String bio;
    
    private String imageUrl;
    
    @Column(columnDefinition = "TEXT")
    private String socialLinks;  // JSON format
    
    @CreationTimestamp
    private LocalDateTime createdAt;
}
```

### Testimonial Entity
```java
@Entity
@Table(name = "testimonials")
public class Testimonial {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String authorName;
    
    @Column(nullable = false)
    private String authorTitle;
    
    @Column(columnDefinition = "TEXT")
    private String content;
    
    @Min(1)
    @Max(5)
    private Integer rating;
    
    @CreationTimestamp
    private LocalDateTime createdAt;
}
```

---

## 🔐 CORS Configuration

Update `SecurityConfig.java` to allow frontend requests:

```java
@Configuration
@EnableWebSecurity
public class SecurityConfig {
    
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .cors(cors -> cors.configurationSource(request -> {
                CorsConfiguration config = new CorsConfiguration();
                config.setAllowedOrigins(Arrays.asList(
                    "http://localhost:3000",           // Dev
                    "http://localhost:5173",           // Vite alt port
                    "https://your-domain.com"          // Production
                ));
                config.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));
                config.setAllowedHeaders(Arrays.asList("*"));
                config.setAllowCredentials(true);
                config.setMaxAge(3600L);
                return config;
            }))
            .csrf(csrf -> csrf.disable())
            .authorizeHttpRequests(authz -> authz
                .requestMatchers("/api/**").permitAll()  // Public API
                .requestMatchers("/admin/**").authenticated()  // Protected routes
                .anyRequest().permitAll()
            )
            // ... rest of configuration
        return http.build();
    }
}
```

---

## 📊 Database Initialization

### Insert Sample Data (Optional)

Create `V8__Insert_sample_data.sql` in migrations:

```sql
-- Insert Sample Services
INSERT INTO services (title, description, icon, features, created_at, updated_at)
VALUES 
('IoT Platform Development', 'Custom IoT platforms tailored to your business needs', 'cloud', 'Scalable, secure, real-time', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Smart Device Integration', 'Seamless integration of IoT devices', 'cpu', 'Multi-protocol, legacy compatible', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Data Analytics', 'Real-time data processing and insights', 'chart', 'Advanced analytics, visualizations', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Insert Sample Projects
INSERT INTO projects (title, description, image_url, tags, featured, created_at, updated_at)
VALUES
('Smart Factory Automation', 'IoT solutions for manufacturing', '/images/project1.jpg', 'IoT,Manufacturing', TRUE, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Energy Management System', 'Real-time energy optimization', '/images/project2.jpg', 'Energy,IoT', TRUE, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Fleet Tracking', 'GPS-based fleet management', '/images/project3.jpg', 'Tracking,IoT', FALSE, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Insert Sample Team
INSERT INTO team_members (name, role, bio, image_url, created_at)
VALUES
('Ahmed Karim', 'CEO & Founder', 'Visionary leader with 15+ years', '/images/team1.jpg', CURRENT_TIMESTAMP),
('Fatima Mansour', 'CTO', 'Expert in cloud architecture', '/images/team2.jpg', CURRENT_TIMESTAMP),
('Hassan Khalil', 'Lead Developer', 'Full-stack IoT specialist', '/images/team3.jpg', CURRENT_TIMESTAMP);

-- Insert Sample Testimonials
INSERT INTO testimonials (author_name, author_title, content, rating, created_at)
VALUES
('John Smith', 'CEO, TechCorp', 'Exceptional quality and service!', 5, CURRENT_TIMESTAMP),
('Sarah Johnson', 'Operations Manager', 'Professional and on-time delivery.', 5, CURRENT_TIMESTAMP),
('Michael Chen', 'Director, Smart Energy', 'Reduced costs by 30%. Outstanding ROI!', 5, CURRENT_TIMESTAMP);
```

---

## 🧪 Testing the Endpoints

### Using cURL

```bash
# Get Services
curl -X GET http://localhost:8080/api/services

# Get Projects
curl -X GET http://localhost:8080/api/projects

# Get Team
curl -X GET http://localhost:8080/api/team

# Get Testimonials
curl -X GET http://localhost:8080/api/testimonials

# Submit Contact
curl -X POST http://localhost:8080/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "subject": "Test Subject",
    "message": "Test message"
  }'
```

### Using Postman

1. Create collection "KaTEK API"
2. Add requests for each endpoint
3. Set method (GET/POST)
4. Set body for POST requests (raw JSON)
5. Send and verify responses

---

## ✅ Implementation Checklist

### Backend Setup
- [ ] Create Service, Project, Team, Testimonial, Contact entities
- [ ] Create repositories for each entity
- [ ] Create service classes with business logic
- [ ] Create controllers with API endpoints
- [ ] Configure CORS to allow frontend origin
- [ ] Add validation annotations
- [ ] Add error handling and logging

### Database
- [ ] Create migration files for new tables (V8, V9, etc.)
- [ ] Run migrations: `mvn clean test`
- [ ] Verify tables created in PostgreSQL
- [ ] Insert sample data (optional but recommended)

### Testing
- [ ] Test GET endpoints return data
- [ ] Test POST endpoint accepts contact form
- [ ] Verify CORS headers in responses
- [ ] Test error handling (invalid input, etc.)
- [ ] Test on frontend dev server

### Integration
- [ ] Connect frontend to backend
- [ ] Verify data loads in frontend
- [ ] Test contact form submission
- [ ] Test on mobile and desktop
- [ ] Verify no console errors

---

## 🚀 Running the Full Stack

### Terminal 1: Backend
```bash
cd backend-springBoot/katek-website
mvn spring-boot:run
# Server runs on http://localhost:8080
```

### Terminal 2: Frontend
```bash
cd frontend-react
npm run dev
# App runs on http://localhost:3000
```

### Verify
1. Visit http://localhost:3000
2. Check all sections load with data
3. Test contact form submission
4. Check browser console for errors
5. Check backend logs for API calls

---

## 📝 Response Format Guidelines

All API responses should follow this structure:

### Success Response (200, 201)
```json
{
  "data": { /* actual response data */ },
  "status": "success",
  "timestamp": "2026-02-10T12:30:00Z"
}
```

Or simply return the data directly (current implementation):
```json
[ /* array of items */ ]
```

### Error Response (4xx, 5xx)
```json
{
  "error": "Error message",
  "status": "error",
  "timestamp": "2026-02-10T12:30:00Z"
}
```

---

## 🔗 Related Files

- **Frontend**: `frontend-react/README.md`
- **Frontend API**: `frontend-react/src/services/api.js`
- **Database Migrations**: `backend-springBoot/katek-website/src/main/resources/db/migration/`
- **Security Config**: `backend-springBoot/katek-website/src/main/java/com/katek/katek_website/SecurityConfig.java`

---

## 💡 Best Practices

1. **Validation**: Always validate input on both client and server
2. **Error Handling**: Return meaningful error messages
3. **CORS**: Only allow trusted origins in production
4. **Logging**: Log all important operations
5. **Performance**: Use pagination for large datasets
6. **Security**: Don't expose sensitive information
7. **Documentation**: Comment complex business logic
8. **Testing**: Write unit tests for services

---

## 🆘 Common Issues & Solutions

### CORS Error: "No 'Access-Control-Allow-Origin' header"
**Solution**: Update SecurityConfig CORS settings, ensure frontend URL is allowed

### 404 on /api/services
**Solution**: Verify controller exists and is annotated with @RestController and @RequestMapping

### 400 Bad Request on Contact submission
**Solution**: Verify request body matches expected JSON structure, add @Valid annotation

### Data not showing on frontend
**Solution**: Verify backend returns correct JSON format, check Network tab in DevTools

---

## 📞 Support

For questions about this implementation:
1. Check the DEPLOYMENT.md in frontend-react folder
2. Review Spring Boot documentation
3. Check example code in SecurityConfig.java
4. Review existing JWT implementation for patterns

---

**Document Created**: February 10, 2026
**Version**: 1.0
**Status**: Ready for Implementation
