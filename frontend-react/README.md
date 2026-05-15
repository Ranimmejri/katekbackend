# KaTEK Frontend React Application

A modern, responsive single-page application (SPA) for KaTEK's public website built with React and Vite.

## Features

- ✅ Fully responsive design (mobile, tablet, desktop)
- ✅ Single-page application with smooth scrolling navigation
- ✅ Dynamic content from backend API
- ✅ Modern UI with glassmorphism and gradients
- ✅ Contact form with validation
- ✅ Testimonial carousel
- ✅ Service showcase
- ✅ Project portfolio
- ✅ Team members display
- ✅ Newsletter subscription ready

## Tech Stack

- **React** 18.3.1 - UI Framework
- **Vite** 5.0.8 - Build tool
- **Axios** 1.6.5 - HTTP client
- **CSS3** - Styling with modern features

## Project Structure

```
frontend-react/
├── src/
│   ├── components/
│   │   ├── App.jsx           # Main app component
│   │   ├── Header.jsx        # Navigation header
│   │   ├── Hero.jsx          # Hero/banner section
│   │   ├── Services.jsx      # Services section
│   │   ├── Projects.jsx      # Portfolio section
│   │   ├── Team.jsx          # Team members section
│   │   ├── Testimonials.jsx  # Reviews/testimonials
│   │   ├── Contact.jsx       # Contact form
│   │   └── Footer.jsx        # Footer
│   ├── services/
│   │   └── api.js            # API client & endpoints
│   ├── styles/
│   │   └── App.css           # All styling
│   └── main.jsx              # React entry point
├── index.html                # HTML template
├── package.json              # Dependencies
├── vite.config.js            # Vite configuration
└── README.md                 # This file
```

## Installation & Setup

### Prerequisites
- Node.js 16+ and npm/yarn installed
- Backend Spring Boot server running on `http://localhost:8080`

### Install Dependencies

```bash
cd frontend-react
npm install
```

### Development Server

Start the development server with hot reload:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

The vite config includes a proxy for `/api` routes to `http://localhost:8080`, so API calls will work seamlessly.

### Build for Production

Create an optimized production build:

```bash
npm run build
```

Output will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## API Endpoints

The application connects to the following backend endpoints:

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/services` | GET | Fetch all services |
| `/api/projects` | GET | Fetch all projects |
| `/api/team` | GET | Fetch team members |
| `/api/testimonials` | GET | Fetch testimonials |
| `/api/contact` | POST | Submit contact form |

### Contact Form Payload

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Project Inquiry",
  "message": "I'm interested in your IoT services..."
}
```

## Components Overview

### Header
- Sticky navigation bar
- Mobile hamburger menu
- Logo with tagline
- Smooth scroll links

### Hero
- Eye-catching banner
- Call-to-action buttons
- Animated text entrance
- Background gradients

### Services
- 3-column grid layout
- Card-based design
- Icons for each service
- Hover animations

### Projects
- Responsive portfolio grid
- Featured projects
- Project cards with descriptions
- Image placeholders

### Team
- Team member cards
- Avatar section
- Role and bio information
- Hover effects

### Testimonials
- Carousel/slider functionality
- Star ratings
- Carousel navigation controls
- Automatic fallback to demo data

### Contact
- Form with validation
- Name, email, subject, message fields
- Success/error alerts
- Contact information display
- Newsletter subscription box

### Footer
- Multi-column layout
- Quick links
- Social media links
- Newsletter signup
- Legal links
- Copyright information

## Styling & Customization

### Color Scheme
The application uses CSS custom properties (variables) for easy theme customization:

```css
--primary-color: #2563eb      /* Blue */
--secondary-color: #1e40af    /* Dark Blue */
--accent-color: #0ea5e9       /* Cyan */
--dark-color: #1f2937         /* Dark Gray */
--light-color: #f9fafb        /* Light Gray */
```

Modify these in `src/styles/App.css` to change the entire theme.

### Responsive Breakpoints

- **Desktop**: 1200px+ 
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## Features & Functionality

### Smooth Scrolling Navigation
Click any navigation link to smoothly scroll to the section.

### Dynamic Content Loading
All sections fetch data from the backend API with fallback demo data if the API is unavailable.

### Contact Form Validation
- Checks all fields are filled
- Shows success message on submission
- Displays error alerts if submission fails
- Clears form after successful submission

### Mobile Responsive
- Hamburger menu on mobile
- Stacked layouts on smaller screens
- Touch-friendly buttons
- Optimized images and fonts

### Performance
- Built with Vite for fast development and production builds
- Code splitting and lazy loading
- Optimized CSS with custom properties
- Minimal dependencies

## Deployment

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

### Deploy to GitHub Pages
Update `package.json`:
```json
"homepage": "https://yourusername.github.io/katek-website"
```

Then:
```bash
npm install gh-pages --save-dev
npm run build
npm run deploy
```

### Deploy with Backend
If deploying the React app as static files in the Spring Boot server:

1. Build the React app:
```bash
npm run build
```

2. Copy `dist/` contents to `backend-springBoot/katek-website/src/main/resources/static/`

3. Build and run the Spring Boot application - it will serve the React app.

## Environment Variables

Create a `.env` file for environment-specific settings:

```
VITE_API_URL=http://localhost:8080
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8080';
```

## Troubleshooting

### API Calls Failing
- Ensure backend is running on port 8080
- Check CORS configuration in Spring Boot
- Verify API endpoints match backend routes

### Styles Not Loading
- Clear browser cache
- Rebuild with `npm run build`
- Check CSS imports in components

### Mobile Menu Not Working
- Clear browser cache
- Check JavaScript console for errors
- Ensure JavaScript is enabled

### Build Size Issues
```bash
npm run build -- --analyze
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Tips

1. **Lazy Load Images**: Use `loading="lazy"` attribute
2. **Code Splitting**: Vite handles this automatically
3. **Compression**: Enable gzip in production server
4. **CDN**: Serve static assets from CDN
5. **Caching**: Configure browser caching headers

## Accessibility

- Semantic HTML elements
- ARIA labels where needed
- Keyboard navigation support
- Color contrast compliance
- Mobile touch targets (44px minimum)

## Security

- No sensitive data in frontend code
- API calls use secure HTTP headers
- Form validation on client and server
- CORS enabled for backend communication

## Contributing

When adding new features:
1. Create components in `src/components/`
2. Add styles to `src/styles/App.css`
3. Use the API client from `src/services/api.js`
4. Test responsive design at all breakpoints
5. Commit with meaningful messages

## License

© 2026 KaTEK. All rights reserved.

## Support

For issues or questions:
- Email: support@katek.local
- Website: https://katek.local
- Documentation: See MIGRATIONS.md and README_DOCUMENTATION.md in backend
