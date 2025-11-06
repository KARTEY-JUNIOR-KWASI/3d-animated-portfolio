# 🚀 Quick Start Guide - BigJuu Tech Portfolio

## Get Up and Running in 3 Steps

### Step 1: Install Dependencies
```bash
npm install --legacy-peer-deps
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🎨 What You'll See

The portfolio includes:

1. **Hero Section** - 3D animated sphere with rotating motion
2. **About Section** - Floating 3D cubes with mission/vision cards
3. **Services** - 8 interactive service cards with tilt effects
4. **Projects** - Portfolio showcase with hover animations
5. **Skills** - Animated skill bars and 3D skill spheres
6. **Contact** - Contact form with social media links
7. **Footer** - Complete footer with navigation

---

## ⚡ Commands Reference

```bash
# Development
npm run dev          # Start dev server (http://localhost:5173)

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Code Quality
npm run lint         # Run ESLint
```

---

## 🎯 Customization Quick Tips

### Change Brand Name
Edit `src/components/Navbar.jsx` and `src/components/Footer.jsx`:
```jsx
<span className="logo-text neon-text">YourBrand</span>
```

### Change Colors
Edit `src/index.css`:
```css
:root {
  --accent-orange: #your-color;
  --accent-blue: #your-color;
  --accent-cyan: #your-color;
}
```

### Update Services
Edit `src/components/Services.jsx` - modify the `servicesData` array.

### Add Projects
Edit `src/components/Projects.jsx` - modify the `projectsData` array.

### Update Contact Info
Edit `src/components/Contact.jsx` and `src/components/Footer.jsx`.

---

## 📱 Testing Responsiveness

- **Desktop:** Default view
- **Tablet:** Resize browser to < 1024px width
- **Mobile:** Resize browser to < 768px width

---

## 🐛 Common Issues

### Issue: "Module not found" errors
**Solution:** Run `npm install --legacy-peer-deps`

### Issue: Port 5173 already in use
**Solution:** Kill the process or use a different port:
```bash
npm run dev -- --port 3000
```

### Issue: Slow performance on older devices
**Solution:** The 3D animations are GPU-intensive. They work best on modern devices.

---

## 🚀 Ready to Deploy?

### Vercel (Recommended)
```bash
npm run build
npx vercel --prod
```

### Netlify
```bash
npm run build
# Upload the 'dist' folder to Netlify
```

---

## 💡 Pro Tips

1. **Customize Images:** Replace images in `/public` folder with your own
2. **Add Google Fonts:** Already using Orbitron & Rajdhani from Google Fonts
3. **SEO:** Update `index.html` meta tags for better SEO
4. **Analytics:** Add Google Analytics in `index.html`

---

**Need Help?** Contact: info@bigjuutech.com

**Built with 💙 in Ghana**
