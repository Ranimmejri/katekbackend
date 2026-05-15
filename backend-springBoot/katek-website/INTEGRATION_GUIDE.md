# KaTEK Website - Spring Boot Integration Summary

## Project Structure

```
backend-springBoot/katek-website/
├── src/main/java/com/katek/katek_website/
│   ├── HomeController.java          (Updated with multiple endpoints)
│   ├── KatekWebsiteApplication.java (Main Spring Boot app)
│   └── SecurityConfig.java          (Existing security config)
│
├── src/main/resources/
│   ├── application.properties       (Updated with Thymeleaf & static config)
│   │
│   ├── templates/
│   │   ├── index.html              (Main template with fragment inclusions)
│   │   └── fragments/
│   │       ├── navbar.html         (Navigation fragment)
│   │       ├── hero.html           (Hero section fragment)
│   │       ├── about.html          (About section fragment)
│   │       ├── services.html       (Services section fragment)
│   │       ├── projects.html       (Projects section fragment)
│   │       ├── team.html           (Team section fragment)
│   │       ├── testimonials.html   (Testimonials section fragment)
│   │       ├── contact.html        (Contact section fragment)
│   │       └── footer.html         (Footer fragment)
│   │
│   └── static/
│       ├── styles.css              (All styling)
│       ├── script.js               (All JavaScript functionality)
│       └── Logo_Katek.png          (Company logo - copy manually if needed)
│
└── pom.xml                         (Maven dependencies)
```

## Changes Made

### 1. Static Resources (CSS & JavaScript)
- **Location**: `src/main/resources/static/`
- **Files**:
  - `styles.css` - Complete styling with dark/light mode support
  - `script.js` - All interactive features and animations
- **Features**:
  - Theme toggle (light/dark mode)
  - Custom cursor effects
  - Scroll animations
  - Particle effects
  - Testimonial slider
  - Contact form handling
  - Smooth scrolling
  - Mobile responsive design

### 2. Template Organization (HTML)
- **Main Template**: `src/main/resources/templates/index.html`
  - Uses Thymeleaf template engine
  - Includes all fragments using `th:replace`
  - Links to static resources using `@{...}` syntax

- **Fragment Templates**: `src/main/resources/templates/fragments/`
  - Modular, reusable components
  - Each section is a separate HTML file
  - Easy to maintain and update

### 3. Controller (HomeController.java)
**Location**: `src/main/java/com/katek/katek_website/`

**Endpoints**:
- `GET /` - Main home page
- `GET /home` - Alternative home page access
- `GET /about` - About section
- `GET /services` - Services section
- `GET /projects` - Projects section
- `GET /team` - Team section
- `GET /contact` - Contact section

All endpoints return the same `index.html` template with appropriate model attributes.

### 4. Configuration (application.properties)
**Added Thymeleaf Configuration**:
```properties
spring.thymeleaf.prefix=classpath:/templates/
spring.thymeleaf.suffix=.html
spring.thymeleaf.mode=HTML
spring.thymeleaf.encoding=UTF-8
spring.thymeleaf.cache=true
```

**Added Static Resources Configuration**:
```properties
spring.web.resources.static-locations=classpath:/static/
spring.mvc.static-path-pattern=/static/**
```

## Features Included

### Design Features
- ✅ Modern dark/light mode toggle
- ✅ Custom cursor with hover effects
- ✅ Particle background animation
- ✅ Gradient text animations
- ✅ Smooth scroll reveal animations
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Professional color scheme

### Interactive Features
- ✅ Navigation with active link highlighting
- ✅ Mobile hamburger menu
- ✅ Testimonial carousel/slider
- ✅ Counter animations
- ✅ Contact form with validation
- ✅ Newsletter subscription
- ✅ Social media links
- ✅ Smooth scroll navigation

### Sections
1. **Hero** - Eye-catching landing section with statistics
2. **About** - Company mission and values
3. **Services** - 6 service offerings with descriptions
4. **Projects** - Portfolio showcase with 4 featured projects
5. **Team** - Team members with social links
6. **Testimonials** - Client success stories
7. **Contact** - Contact information and contact form
8. **Footer** - Links and newsletter signup

## How to Run

### Prerequisites
- Java 17+ (or configured JDK in pom.xml)
- PostgreSQL database (or update database config)
- Maven

### Build & Run
```bash
cd backend-springBoot/katek-website

# Build the project
mvn clean install

# Run the application
mvn spring-boot:run
```

### Access
- Open browser: `http://localhost:8080`
- Navigation anchors work for all sections

## Customization

### Update Company Information
Edit the following files to change company details:
- `templates/fragments/hero.html` - Update hero section text
- `templates/fragments/about.html` - Update company description
- `templates/fragments/contact.html` - Update contact details
- `templates/fragments/footer.html` - Update footer information

### Add Team Members
Edit `templates/fragments/team.html` - Duplicate team-card divs with new member info

### Add New Projects
Edit `templates/fragments/projects.html` - Add new project cards

### Modify Services
Edit `templates/fragments/services.html` - Update service descriptions and details

### Styling
All styling is centralized in `static/styles.css` with:
- CSS variables for colors
- Dark/light mode support
- Responsive breakpoints
- Animation definitions

### JavaScript
All functionality is in `static/script.js`:
- Easy to modify animations
- Form handling logic
- Event listeners
- Slider functionality

## Notes

- The Logo image (`Logo_Katek.png`) should be placed in `src/main/resources/static/`
- All external resources (fonts) are loaded from Google Fonts (no local dependencies)
- The website is fully responsive and works on all device sizes
- Form submission currently shows a simulated response (can be connected to backend API)
- All animations respect the `prefers-reduced-motion` setting

## Future Enhancements

Possible additions:
1. Backend API for form submissions
2. Database for testimonials and projects
3. Blog section with articles
4. Case studies page
5. Pricing page
6. Client login portal
7. Admin dashboard
8. SEO optimization
9. Analytics integration
10. Email notifications

---
**Last Updated**: February 2026
**Version**: 1.0.0
