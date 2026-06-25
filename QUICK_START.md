# Quick Start Guide

Get your portfolio up and running in 5 minutes!

## ⚡ Installation (2 minutes)

1. Open terminal in the Portfolio folder:
```bash
cd c:\VsCodex\Portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Visit `http://localhost:3000` 🎉

## ✏️ Quick Edits (5 minutes)

### Change Your Name
**File**: `src/components/Hero.jsx` (line 13)
```jsx
<h1 className="hero-title">
  Hi, I'm your name here
</h1>
```

### Update Email
**File**: `src/components/Contact.jsx` (line 24)
```jsx
{ icon: FiMail, label: 'Email', value: 'your.email@gmail.com', link: 'mailto:your.email@gmail.com' }
```

### Add Your Skills
**File**: `src/components/Skills.jsx` (line 5-15)
```jsx
{ name: 'Your Skill', level: 95 }
```

### Add Projects
**File**: `src/components/Projects.jsx` (line 5-20)
```jsx
{
  id: 1,
  title: 'Your Project',
  description: 'What you built',
  image: 'https://image-url.com/img.jpg',
  technologies: ['React', 'Node.js'],
  link: 'https://project-url.com',
  github: 'https://github.com/you/project'
}
```

## 🎨 Change Colors

**File**: `src/index.css` (line 10-16)

Change these 3 main colors:
```css
--highlight: #e94560;    /* Your brand color */
--primary: #1a1a2e;      /* Main dark color */
--accent: #0f3460;       /* Secondary color */
```

Try these combinations:
- **Blue**: `#0066cc` / `#004499` / `#003366`
- **Purple**: `#7c3aed` / `#5b21b6` / `#4c1d95`
- **Green**: `#10b981` / `#059669` / `#047857`
- **Red**: `#ef4444` / `#dc2626` / `#991b1b`

## 🚀 Build for Production

```bash
npm run build
```

This creates a `dist` folder ready to deploy!

## 📤 Deploy (Pick One)

### Vercel (Easiest)
1. Push code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Connect your repo
4. Deploy! ✨

### Netlify
1. Build: `npm run build`
2. Drag `dist` folder to [netlify.com](https://netlify.com)
3. Done!

### Your Own Server
Upload `dist` folder contents via FTP to your hosting.

## 📚 File Structure

```
Portfolio/
├── src/
│   ├── components/      ← Edit these files
│   ├── App.jsx
│   └── index.css        ← Change colors here
├── index.html           ← Update title/description
├── package.json
└── README.md            ← Detailed guide
```

## 🎯 Essential Edits Checklist

- [ ] Hero title and subtitle
- [ ] About section text
- [ ] Your skills and levels
- [ ] Add your projects
- [ ] Work experience
- [ ] Email and contact info
- [ ] Social media links
- [ ] Brand colors (optional)

## 💡 Pro Tips

1. **Images**: Use high-quality screenshots (500x300px)
2. **Links**: Update all `#` with real URLs
3. **Colors**: Use hex color picker at [color-hex.com](https://www.color-hex.com)
4. **Testing**: Test on phone using browser DevTools (F12)
5. **Content**: Keep descriptions short and impactful

## 🔧 Common Issues

### Page looks broken
→ Make sure all imports are correct in components

### Images not loading
→ Check image URLs are correct and accessible

### Styles look wrong
→ Hard refresh browser (Ctrl+Shift+R)

### Form not working
→ Check browser console (F12) for errors

## 📖 More Info

- **Customization Guide**: Read `CUSTOMIZATION_GUIDE.md`
- **Full README**: Read `README.md`
- **Component Files**: Check comments in component files

## 🆘 Need Help?

1. Check the CUSTOMIZATION_GUIDE.md
2. Read comments in the source code
3. Search for component names in README.md
4. Visit official docs:
   - [React](https://react.dev)
   - [Vite](https://vitejs.dev)

---

**You're all set! Start customizing and show the world your skills! 🚀**
