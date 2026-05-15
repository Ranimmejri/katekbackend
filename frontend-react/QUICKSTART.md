# Frontend React - Quick Start Guide

## Getting Started (2 minutes)

### 1. Install Dependencies
```bash
cd frontend-react
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

Visit: http://localhost:3000

### 3. Backend Connection
Ensure backend is running on port 8080. The dev server automatically proxies API calls.

## Available Scripts

```bash
npm run dev      # Start development server with hot reload
npm run build    # Create production build
npm run preview  # Preview production build locally
```

## Project Layout

```
📁 frontend-react/
├── 📄 index.html              ← Browser entry point
├── 📄 package.json            ← Dependencies
├── 📄 vite.config.js          ← Vite config
├── 📁 src/
│   ├── 📄 main.jsx            ← React root
│   ├── 📁 components/         ← React components
│   │   ├── App.jsx
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Services.jsx
│   │   ├── Projects.jsx
│   │   ├── Team.jsx
│   │   ├── Testimonials.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── 📁 services/
│   │   └── api.js             ← API client
│   └── 📁 styles/
│       └── App.css            ← All styling
└── 📄 README.md               ← Full documentation
```

## Key Features

✨ **Sections:**
- Hero banner with CTAs
- Services showcase
- Project portfolio
- Team member profiles
- Testimonials carousel
- Contact form
- Footer with links

⚡ **Performance:**
- Built with Vite (instant HMR)
- Code splitting
- Optimized CSS
- Minimal dependencies

📱 **Responsive:**
- Mobile-first design
- Hamburger menu
- Touch-friendly
- All devices supported

🔄 **API Integration:**
- Auto-proxy to backend
- Error handling
- Demo fallbacks
- Axios client

## Customization

### Colors
Edit CSS variables in `src/styles/App.css`:
```css
--primary-color: #2563eb;
--accent-color: #0ea5e9;
/* ... more colors ... */
```

### Content
Each component fetches from API with fallback demo data.
See `src/services/api.js` for endpoints.

### Styling
All CSS in single file: `src/styles/App.css`
- Global styles
- Component styles
- Responsive breakpoints
- Utilities

## Common Tasks

### Add a New Section
1. Create component in `src/components/NewSection.jsx`
2. Add styles to `src/styles/App.css`
3. Import in `App.jsx`
4. Add ID for navigation

### Connect to New API
Edit `src/services/api.js`:
```javascript
newFeature: async () => {
  const response = await apiClient.get('/api/endpoint');
  return response.data;
}
```

### Deploy to Production
```bash
npm run build
# Upload dist/ folder to server or integrate with backend
```

## Troubleshooting

**Port 3000 in use?**
```bash
npm run dev -- --port 3001
```

**API not connecting?**
- Check backend runs on port 8080
- Check CORS in Spring Boot config
- Check browser console for errors

**Styles not loading?**
```bash
npm run build
# and check dist/ folder was created
```

## Next Steps

- [ ] Customize colors for your brand
- [ ] Add real project images
- [ ] Set up backend endpoints
- [ ] Configure email for contact form
- [ ] Deploy to production
- [ ] Set up analytics
- [ ] Add SEO meta tags

## Support

See main README.md for full documentation.
