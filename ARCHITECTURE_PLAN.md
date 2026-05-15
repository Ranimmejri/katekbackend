# KaTEK Full-Stack Architecture Plan

## 📋 Current State → Target State

### Current Architecture
```
backend-springBoot/
├── Spring Boot MVC + Thymeleaf
├── Static HTML templates
└── PostgreSQL connection
```

### Target Architecture
```
katek-monorepo/
├── backend/                    (Spring Boot REST API)
├── web/                       (React + Tailwind + 3D)
├── admin/                     (React Admin Panel)
├── mobile/                    (React Native)
└── docs/                      (API Documentation)
```

---

## 🏗️ Implementation Roadmap

### Phase 1: Backend API Migration
**Convert Spring Boot to REST API**

```
backend/
├── src/main/java/com/katek/
│   ├── controllers/
│   │   ├── AdminController.java          (NEW)
│   │   ├── ContentController.java        (NEW)
│   │   ├── ServiceController.java        (NEW)
│   │   ├── ProjectController.java        (NEW)
│   │   ├── TeamController.java           (NEW)
│   │   └── ContactController.java        (NEW)
│   ├── models/entities/
│   │   ├── Service.java                  (NEW)
│   │   ├── Project.java                  (NEW)
│   │   ├── TeamMember.java               (NEW)
│   │   ├── Testimonial.java              (NEW)
│   │   ├── ContactMessage.java           (NEW)
│   │   └── CompanyInfo.java              (NEW)
│   ├── repositories/
│   │   ├── ServiceRepository.java        (NEW)
│   │   ├── ProjectRepository.java        (NEW)
│   │   ├── TeamMemberRepository.java     (NEW)
│   │   └── ContactMessageRepository.java (NEW)
│   ├── services/
│   │   ├── AdminService.java             (NEW)
│   │   ├── ContentService.java           (NEW)
│   │   └── FileUploadService.java        (NEW)
│   └── config/
│       ├── CorsConfig.java               (NEW)
│       └── SecurityConfig.java           (UPDATE)
├── pom.xml                               (UPDATE - add REST deps)
└── application.properties                (UPDATE)
```

**Key Endpoints:**
```
GET    /api/services              - List all services
GET    /api/services/:id          - Get service details
POST   /api/services              - Create service (admin)
PUT    /api/services/:id          - Update service (admin)
DELETE /api/services/:id          - Delete service (admin)

GET    /api/projects              - List projects
GET    /api/projects/:id          - Project details
POST   /api/projects              - Create (admin)
PUT    /api/projects/:id          - Update (admin)
DELETE /api/projects/:id          - Delete (admin)

GET    /api/team                  - List team members
POST   /api/team                  - Add team member (admin)
PUT    /api/team/:id              - Update team (admin)
DELETE /api/team/:id              - Remove team (admin)

GET    /api/company               - Company info
PUT    /api/company               - Update company (admin)

POST   /api/contact               - Submit contact form
GET    /api/contact/messages      - Get messages (admin)
DELETE /api/contact/messages/:id  - Delete message (admin)

POST   /api/upload                - Upload image (admin)
GET    /api/upload/:filename      - Serve image
```

---

### Phase 2: React Web Frontend
**Modern web interface with Tailwind, animations, and 3D**

```
web/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── navbar/
│   │   │   ├── Navbar.jsx
│   │   │   └── MobileMenu.jsx
│   │   ├── hero/
│   │   │   ├── HeroSection.jsx
│   │   │   └── ParticlesBackground.jsx
│   │   ├── sections/
│   │   │   ├── Services.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Team.jsx
│   │   │   ├── Testimonials.jsx
│   │   │   └── Contact.jsx
│   │   └── common/
│   │       ├── Header.jsx
│   │       └── Footer.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Services.jsx
│   │   ├── Projects.jsx
│   │   ├── Team.jsx
│   │   └── Contact.jsx
│   ├── hooks/
│   │   ├── useApi.js
│   │   └── useInView.js
│   ├── services/
│   │   └── api.js                (Axios instance)
│   ├── styles/
│   │   └── globals.css           (Tailwind)
│   ├── App.jsx
│   └── main.jsx
├── package.json
├── vite.config.js
└── tailwind.config.js
```

**Technologies:**
- Vite (build tool)
- React Router (navigation)
- Axios (API calls)
- Tailwind CSS (styling)
- Framer Motion (animations)
- Three.js (3D elements)
- React Query (data fetching)

---

### Phase 3: Admin Panel
**Dashboard to manage content**

```
admin/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── Topbar.jsx
│   │   └── ProtectedRoute.jsx
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Services/
│   │   │   ├── ServicesList.jsx
│   │   │   ├── ServiceForm.jsx
│   │   │   └── ServiceEdit.jsx
│   │   ├── Projects/
│   │   │   ├── ProjectsList.jsx
│   │   │   ├── ProjectForm.jsx
│   │   │   └── ProjectEdit.jsx
│   │   ├── Team/
│   │   │   ├── TeamList.jsx
│   │   │   ├── TeamForm.jsx
│   │   │   └── TeamEdit.jsx
│   │   ├── CompanyInfo.jsx
│   │   ├── Messages/
│   │   │   └── ContactMessages.jsx
│   │   ├── ImageUpload.jsx
│   │   └── Login.jsx
│   ├── hooks/
│   │   └── useAuth.js
│   ├── services/
│   │   ├── api.js
│   │   └── auth.js
│   └── App.jsx
├── package.json
└── vite.config.js
```

**Features:**
- Login/Authentication
- Dashboard with statistics
- CRUD operations for all content
- Image upload with preview
- Form validation
- Data tables with pagination
- Rich text editor for descriptions

---

### Phase 4: React Native Mobile App
**Native mobile app (iOS & Android)**

```
mobile/
├── app/
│   ├── (tabs)/
│   │   ├── index.jsx              (Home)
│   │   ├── services.jsx           (Services)
│   │   ├── projects.jsx           (Projects)
│   │   ├── team.jsx               (Team)
│   │   └── contact.jsx            (Contact)
│   └── _layout.jsx
├── components/
│   ├── ThemedText.jsx
│   ├── ThemedView.jsx
│   ├── ServiceCard.jsx
│   ├── ProjectCard.jsx
│   └── ContactForm.jsx
├── hooks/
│   ├── useApi.js
│   └── useColorScheme.js
├── services/
│   └── api.js
├── app.json
└── package.json
```

**Technologies:**
- Expo (React Native framework)
- React Navigation (tabs + stack)
- NativeWind (Tailwind for React Native)
- AsyncStorage (local storage)
- Native device features (camera, etc.)

---

## 🗄️ Database Schema

```sql
-- Services
CREATE TABLE services (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255),
    description TEXT,
    icon VARCHAR(100),
    features JSON,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

-- Projects
CREATE TABLE projects (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255),
    description TEXT,
    image_url VARCHAR(500),
    tags JSON,
    case_study_link VARCHAR(500),
    featured BOOLEAN,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

-- Team Members
CREATE TABLE team_members (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255),
    role VARCHAR(255),
    bio TEXT,
    image_url VARCHAR(500),
    social_links JSON,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

-- Company Info
CREATE TABLE company_info (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    key VARCHAR(255) UNIQUE,
    value TEXT,
    updated_at TIMESTAMP
);

-- Contact Messages
CREATE TABLE contact_messages (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255),
    email VARCHAR(255),
    subject VARCHAR(500),
    message TEXT,
    status VARCHAR(50),
    created_at TIMESTAMP
);

-- Testimonials
CREATE TABLE testimonials (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    author_name VARCHAR(255),
    author_title VARCHAR(255),
    content TEXT,
    rating INT,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

-- Admin Users
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(255) UNIQUE,
    email VARCHAR(255) UNIQUE,
    password_hash VARCHAR(500),
    role VARCHAR(50),
    created_at TIMESTAMP
);
```

---

## 🔐 Authentication & Security

**Backend:**
- JWT tokens for API authentication
- Role-based access control (RBAC)
- Spring Security
- HTTPS enforcement
- CORS configuration for frontend

**Admin Panel:**
- Login page with credentials
- JWT token in localStorage
- Protected routes
- Session timeout

---

## 📦 Deployment Strategy

```
Development:
- Backend: localhost:8080
- Web: localhost:5173
- Admin: localhost:5174
- Mobile: Expo Go

Production:
- Backend: Cloud (AWS/Azure/Heroku)
- Web: Vercel/Netlify
- Admin: Vercel/Netlify
- Mobile: App Store / Google Play

Database:
- PostgreSQL (managed service)
- Backups enabled
- Migrations automated
```

---

## 🎯 Next Steps

### Priority 1: Backend API
- [ ] Create JPA entities (Service, Project, Team, etc.)
- [ ] Implement repositories
- [ ] Create REST controllers
- [ ] Add authentication (JWT)
- [ ] Database migrations

### Priority 2: React Web
- [ ] Setup Vite project
- [ ] Build responsive layout
- [ ] Integrate API calls
- [ ] Add animations with Framer Motion
- [ ] Add 3D elements with Three.js

### Priority 3: Admin Panel
- [ ] Setup React admin dashboard
- [ ] Create CRUD forms
- [ ] Implement authentication
- [ ] Image upload functionality
- [ ] Data validation

### Priority 4: Mobile App
- [ ] Setup React Native with Expo
- [ ] Create tab navigation
- [ ] Implement API integration
- [ ] Native feature integration
- [ ] Build & test

---

## 📚 Tech Stack Summary

| Layer | Technologies |
|-------|--------------|
| **Backend API** | Spring Boot 3, Spring Data JPA, Spring Security, JWT |
| **Database** | PostgreSQL 14+, Flyway Migrations |
| **Web Frontend** | React 18, Vite, Tailwind CSS, Framer Motion, Three.js, Axios |
| **Admin Panel** | React 18, Vite, Tailwind CSS, React Query, React Hook Form |
| **Mobile** | React Native, Expo, NativeWind, React Navigation |
| **DevOps** | Docker, GitHub Actions, PostgreSQL |
| **API Docs** | Swagger/OpenAPI |

---

## 💡 Quick Start Commands

```bash
# Backend
cd backend
mvn clean install
mvn spring-boot:run

# Web
cd web
npm install
npm run dev

# Admin
cd admin
npm install
npm run dev

# Mobile
cd mobile
npm install
npx expo start
```

---

**Status**: Ready for implementation
**Version**: 1.0 Plan
**Last Updated**: February 10, 2026
