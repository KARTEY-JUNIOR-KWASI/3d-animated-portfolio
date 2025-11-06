# 🚀 BigJuu Tech - 3D Portfolio Website

A stunning, futuristic 3D interactive portfolio website for BigJuu Tech, showcasing cutting-edge digital solutions and creative technology services from Ghana.

![BigJuu Tech](https://img.shields.io/badge/BigJuu-Tech-orange?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react)
![Three.js](https://img.shields.io/badge/Three.js-black?style=for-the-badge&logo=three.js)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

## ✨ Features

- 🎨 **3D Interactive Elements** - Built with Three.js and React Three Fiber
- 🌊 **Smooth Animations** - Powered by Framer Motion
- 💫 **Glassmorphism UI** - Modern, futuristic design with neon accents
- 📱 **Fully Responsive** - Perfect on all devices
- 🌙 **Dark Mode** - Enabled by default with orange, blue, and cyan highlights
- ⚡ **Performance Optimized** - Fast loading and smooth interactions
- 🎯 **Interactive 3D Models** - Rotating spheres, floating cubes, and animated elements

## 🎯 Sections

### 1. **Hero Section**
- 3D animated rotating sphere
- Gradient animated logo
- Smooth scroll indicators
- Statistics showcase

### 2. **About Section**
- 3D floating cubes animation
- Mission, Vision, and Values cards
- Glassmorphism design

### 3. **Services Section**
- 8 Interactive service cards with 3D tilt effects
- Services include:
  - 🌐 Website Development
  - 📱 Mobile App Development
  - 🧾 Brochure & Label Design
  - 🎨 Branding & Visual Identity
  - 🎵 Music Distribution
  - 📢 Social Media Management
  - ✉️ SMS & Email Marketing
  - 💼 Digital Strategy

### 4. **Projects Portfolio**
- Animated project cards with hover effects
- Image overlays with project details
- Technology tags
- 6 Featured projects

### 5. **Skills Section**
- 3D rotating skill spheres
- Animated progress bars
- 13 Technical skills showcased:
  - HTML, CSS, JavaScript, React
  - Node.js, Python, Java, C++
  - Flutter
  - Photoshop, Figma, CorelDRAW, Canva

### 6. **Contact Section**
- Interactive contact form
- Social media links (WhatsApp, LinkedIn, Instagram, YouTube)
- Contact information cards
- Form validation

### 7. **Footer**
- Quick links
- Services overview
- Contact details
- Copyright information

## 🛠️ Tech Stack

- **Frontend Framework:** React 18.3.1
- **3D Graphics:** Three.js, React Three Fiber, React Three Drei
- **Animations:** Framer Motion
- **Build Tool:** Vite
- **Styling:** Custom CSS with CSS Variables
- **Fonts:** Orbitron (headings), Rajdhani (body)

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd workspace
```

2. **Install dependencies**
```bash
npm install --legacy-peer-deps
```

3. **Start development server**
```bash
npm run dev
```

4. **Build for production**
```bash
npm run build
```

5. **Preview production build**
```bash
npm run preview
```

## 📁 Project Structure

```
workspace/
├── public/               # Static assets (images, icons)
│   ├── award1.png
│   ├── award2.png
│   ├── certificate.png
│   ├── p1.jpg - p5.jpg  # Project images
│   └── service1-3.png   # Service icons
├── src/
│   ├── components/      # React components
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx          # Main app component
│   ├── App.css          # App-level styles
│   ├── index.css        # Global styles
│   └── main.jsx         # Entry point
├── index.html
├── package.json
└── vite.config.js
```

## 🎨 Design System

### Colors
- **Background Primary:** `#0a0a0a`
- **Background Secondary:** `#121212`
- **Accent Orange:** `#ff6b35`
- **Accent Blue:** `#00d4ff`
- **Accent Cyan:** `#00ffcc`
- **Text Primary:** `#ffffff`
- **Text Secondary:** `#b0b0b0`

### Typography
- **Headings:** Orbitron (Bold, Modern, Tech-forward)
- **Body:** Rajdhani (Clean, Readable)

### Effects
- Glassmorphism with backdrop blur
- Neon glow effects
- Gradient animations
- 3D transformations
- Parallax scrolling

## 🌟 Key Features Explained

### 3D Animations
- Uses React Three Fiber for declarative 3D rendering
- Custom animated spheres and cubes
- Orbit controls for interactive 3D elements
- Lighting effects with point lights and directional lights

### Smooth Scrolling
- Intersection Observer API for scroll animations
- Framer Motion for entrance animations
- Smooth scroll behavior across all sections

### Responsive Design
- Mobile-first approach
- Breakpoints: 480px, 768px, 1024px
- Adaptive layouts and typography
- Touch-friendly interactions

### Performance
- Code splitting ready
- Optimized 3D models
- Lazy loading for images
- Minimal re-renders with React best practices

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🎯 Customization

### Update Brand Colors
Edit CSS variables in `src/index.css`:
```css
:root {
  --accent-orange: #ff6b35;
  --accent-blue: #00d4ff;
  --accent-cyan: #00ffcc;
}
```

### Add New Services
Edit `src/components/Services.jsx` and add to `servicesData` array.

### Add New Projects
Edit `src/components/Projects.jsx` and add to `projectsData` array.

### Update Contact Information
Edit `src/components/Contact.jsx` and `src/components/Footer.jsx`.

## 🚀 Deployment

### Deploy to Vercel
```bash
npm run build
vercel --prod
```

### Deploy to Netlify
```bash
npm run build
# Upload dist folder to Netlify
```

## 📄 License

© 2025 BigJuu Tech. All rights reserved.

## 🤝 Contributing

This is a portfolio project for BigJuu Tech. For inquiries, please contact info@bigjuutech.com

## 📞 Contact

- **Location:** Accra, Ghana
- **Email:** info@bigjuutech.com
- **Phone:** +233 XX XXX XXXX
- **Website:** [bigjuutech.com](#)

---

**Built with 💙 in Ghana** | Innovating the Future of Digital Experience
