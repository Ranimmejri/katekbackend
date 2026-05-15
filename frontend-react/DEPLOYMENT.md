# Frontend React Deployment & Integration Guide

## Quick Start (Development)

### 1. Install Dependencies
```bash
cd frontend-react
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

Visit: **http://localhost:3000**

The dev server automatically proxies API calls to the backend on port 8080.

---

## Production Build

### Build the React App
```bash
npm run build
```

This creates optimized files in the `dist/` folder.

### Option 1: Serve as Standalone SPA (Recommended for Initial Testing)

Use any HTTP server:

```bash
# Using Python
python -m http.server 3000 --directory dist

# Using Node http-server
npx http-server dist -p 3000

# Using Live Server or any web server
```

**Important**: Configure CORS in Spring Boot to allow requests from `http://localhost:3000`

---

## Option 2: Integrate with Spring Boot (Production Deployment)

This serves the React app as static files from the Spring Boot backend.

### Step 1: Build React App
```bash
cd frontend-react
npm run build
```

### Step 2: Copy Build Files to Backend
Copy the contents of `dist/` to the Spring Boot static directory:

```bash
# Windows
xcopy frontend-react\dist\* backend-springBoot\katek-website\src\main\resources\static\ /E /Y

# macOS/Linux
cp -r frontend-react/dist/* backend-springBoot/katek-website/src/main/resources/static/
```

### Step 3: Build Spring Boot Application
```bash
cd backend-springBoot/katek-website
mvn clean package -DskipTests
```

### Step 4: Run the Application
```bash
java -jar target/katek-website-0.0.1-SNAPSHOT.jar
```

The app will be available at: **http://localhost:8080**

---

## Backend Configuration

### Enable CORS (If Using Separate Frontend Server)

Update `backend-springBoot/katek-website/src/main/java/com/katek/katek_website/SecurityConfig.java`:

```java
@Configuration
@EnableWebSecurity
public class SecurityConfig {
    
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .cors(cors -> cors.configurationSource(request -> {
                CorsConfiguration config = new CorsConfiguration();
                config.setAllowedOrigins(Arrays.asList("http://localhost:3000"));
                config.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));
                config.setAllowedHeaders(Arrays.asList("*"));
                config.setAllowCredentials(true);
                return config;
            }))
            .csrf(csrf -> csrf.disable())
            // ... rest of config
        return http.build();
    }
}
```

### API Endpoints Required

The frontend expects these endpoints from the backend:

| Endpoint | Method | Response |
|----------|--------|----------|
| `/api/services` | GET | Array of service objects |
| `/api/projects` | GET | Array of project objects |
| `/api/team` | GET | Array of team member objects |
| `/api/testimonials` | GET | Array of testimonial objects |
| `/api/contact` | POST | Confirmation message |

**Example Service Response:**
```json
[
  {
    "id": 1,
    "title": "IoT Platform Development",
    "description": "Custom IoT platforms...",
    "icon": "cloud",
    "features": "..."
  }
]
```

---

## Environment Variables

### Development (.env.development)
```
VITE_API_URL=http://localhost:8080
```

### Production (.env.production)
```
VITE_API_URL=https://your-domain.com
```

### Usage in Code
```javascript
const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8080';
```

---

## Deployment Options

### Option A: Vercel (Recommended for Quick Deploy)

```bash
npm install -g vercel
cd frontend-react
vercel
```

During setup:
- Set API URL to your backend domain
- Configure environment variables
- Vercel will automatically deploy on every push

### Option B: Netlify

1. Build React app: `npm run build`
2. Connect GitHub repo to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Add environment variables

### Option C: AWS S3 + CloudFront

```bash
# Build app
npm run build

# Deploy to S3
aws s3 sync dist/ s3://your-bucket-name/ --delete

# Invalidate CloudFront cache (if using)
aws cloudfront create-invalidation --distribution-id YOUR_ID --paths "/*"
```

### Option D: Docker Deployment

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Create `nginx.conf`:
```nginx
server {
    listen 80;
    location / {
        root /usr/share/nginx/html;
        try_files $uri $uri/ /index.html;
    }
    location /api {
        proxy_pass http://backend:8080;
    }
}
```

Build and run:
```bash
docker build -t katek-frontend .
docker run -p 3000:80 katek-frontend
```

---

## Backend API Implementation

### Spring Boot Service Classes

**Service Interface** (`ServiceService.java`):
```java
public interface IServiceService {
    List<Service> getAllServices();
    Service getServiceById(Long id);
    Service createService(Service service);
    Service updateService(Long id, Service service);
    void deleteService(Long id);
}
```

**Controller** (`ServiceController.java`):
```java
@RestController
@RequestMapping("/api/services")
@CrossOrigin(origins = "http://localhost:3000")
public class ServiceController {
    
    @GetMapping
    public ResponseEntity<List<Service>> getAllServices() {
        return ResponseEntity.ok(serviceService.getAllServices());
    }
    
    @PostMapping
    public ResponseEntity<Service> createService(@RequestBody Service service) {
        return ResponseEntity.created(null).body(serviceService.createService(service));
    }
}
```

---

## Testing

### Frontend Testing
```bash
# Start dev server
npm run dev

# Open browser to http://localhost:3000
# Test all sections load with data
# Test responsive design (press F12, toggle device toolbar)
# Test contact form submission
```

### API Testing
```bash
# Test services endpoint
curl http://localhost:8080/api/services

# Test contact endpoint
curl -X POST http://localhost:8080/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test",
    "email": "test@example.com",
    "subject": "Test",
    "message": "Test message"
  }'
```

---

## Production Checklist

- [ ] Build React app: `npm run build`
- [ ] Verify `dist/` folder created
- [ ] Test all API endpoints are working
- [ ] Configure CORS in Spring Boot
- [ ] Set correct API URLs for production
- [ ] Enable HTTPS
- [ ] Configure security headers
- [ ] Set up monitoring/logging
- [ ] Test on mobile devices
- [ ] Run Lighthouse audit
- [ ] Set up backups
- [ ] Plan rollback strategy

---

## Monitoring & Logs

### Frontend Monitoring
```javascript
// Add error tracking
window.onerror = (msg, url, lineNo, columnNo, error) => {
  console.error('Error:', { msg, url, lineNo, columnNo, error });
  // Send to logging service
};
```

### Backend Logs
```bash
# View application logs
tail -f logs/application.log

# For Docker
docker logs -f container-name
```

---

## Performance Optimization

### Frontend
- Enable gzip compression
- Minify CSS/JS (Vite does this automatically)
- Cache static assets (1 year)
- Use CDN for static files
- Lazy load images

### Backend
- Enable database connection pooling
- Cache API responses where appropriate
- Use pagination for large datasets
- Monitor query performance

---

## Troubleshooting

### API Calls Return 404
- Verify backend endpoints exist
- Check API URL configuration
- Verify CORS settings

### CORS Errors
- Check Spring Boot CORS configuration
- Verify frontend URL is whitelisted
- Check browser console for details

### Blank White Page After Deploy
- Check browser console for JavaScript errors
- Verify static files are served correctly
- Check that `index.html` is in root of static directory

### High Memory Usage
- Check for memory leaks in frontend
- Monitor database connections
- Profile with Chrome DevTools

---

## Next Steps

1. **Setup Backend APIs**: Implement all required endpoints
2. **Configure CORS**: Allow frontend to communicate with backend
3. **Test Locally**: Run both frontend and backend locally
4. **Deploy Backend**: Deploy Spring Boot application to server
5. **Deploy Frontend**: Build and deploy React app
6. **Setup SSL/HTTPS**: For production security
7. **Configure Domain**: Point domain to deployed application
8. **Setup Monitoring**: Add logging and error tracking
9. **Setup Backups**: Regular database and file backups
10. **Plan Updates**: Document deployment process for future updates

---

## Support

For issues:
- Check console for errors (F12)
- Review logs in backend
- Verify API endpoints are working
- Test CORS configuration
- Check environment variables are set correctly
