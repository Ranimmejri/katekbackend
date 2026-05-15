# Quick Start Guide

## 🚀 Get Started in 3 Minutes

### 1. Install & Run
```bash
cd frontend-enterprise
npm install --legacy-peer-deps
npm run dev
```
Visit: http://localhost:3003

### 2. Make Changes
Edit files in `src/` directory. Changes hot-reload automatically.

### 3. Deploy
```bash
npm run build
# Deploy the 'dist' folder to Vercel, Netlify, etc.
```

---

## 📁 Key Files to Edit

| File | Purpose |
|------|---------|
| `src/components/*.tsx` | Edit page sections |
| `src/styles.css` | Edit colors & animations |
| `tailwind.config.cjs` | Edit theme colors |
| `src/services/api.ts` | Update API endpoints |
| `.env` | Set API URL |

---

## 🎨 Customization Examples

### Change Primary Color
Edit `tailwind.config.cjs`:
```javascript
colors: {
  primary: '#YOUR_HEX_CODE'
}
```

### Add New Section
Create `src/components/YourSection.tsx`:
```tsx
export const YourSection: React.FC = () => (
  <section className="section bg-white">
    <div className="container-wide">
      {/* Your content */}
    </div>
  </section>
)
```

Add to `src/App.tsx`:
```tsx
<YourSection />
```

### Update API Endpoint
Edit `src/services/api.ts`:
```typescript
yourEndpoint: () => axios.get('/api/your-endpoint'),
```

---

## 🔗 Important Links

- **Dev Server**: http://localhost:3003
- **Production Build**: `npm run build` → creates `dist/` folder
- **README**: See [README.md](README.md) for detailed docs
- **Completion Report**: See [COMPLETION.md](COMPLETION.md)

---

## ✅ Deployment Checklist

Before deploying:
- [ ] Update `.env` with production API URL
- [ ] Run `npm run build` successfully
- [ ] Test `npm run preview` 
- [ ] Check responsive design on mobile
- [ ] Verify dark/light theme toggle
- [ ] Test contact form sends data
- [ ] Check all links work

---

## 🆘 Troubleshooting

**Port already in use?**
- Vite uses next available port (3004, 3005, etc.)

**API connection error?**
- Check `.env` has correct VITE_API_URL
- Ensure backend server is running

**Theme not saving?**
- Clear browser cache: Ctrl+Shift+Delete
- Hard refresh: Ctrl+Shift+R

**Build failed?**
```bash
rm -rf node_modules
npm install --legacy-peer-deps
npm run build
```

---

**Need help?** Read the full [README.md](README.md) for comprehensive documentation.
