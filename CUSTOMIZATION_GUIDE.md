# Portfolio Customization Guide

This guide walks you through personalizing your portfolio with your own information.

## 🎯 Step-by-Step Customization

### 1. Update Hero Section

**File**: `src/components/Hero.jsx`

```jsx
// Update the main title
<h1 className="hero-title">
  Hi, I'm a <span className="highlight">Your Job Title</span>
</h1>

// Update subtitle
<p className="hero-subtitle">
  Your tagline or specialty here
</p>

// Update description
<p className="hero-description">
  Write about your expertise and passion...
</p>
```

**File**: `src/components/Hero.jsx` (Social Links)
```jsx
// Update social media links
<a href="https://github.com/yourprofile" className="social-link" aria-label="GitHub">
  <FiGithub />
</a>
```

### 2. Customize About Section

**File**: `src/components/About.jsx`

```jsx
// Update intro text
const [
  { label: 'Years Experience', value: '5+' },
  { label: 'Projects Completed', value: '20+' },
  { label: 'Happy Clients', value: '15+' },
  { label: 'Dedication', value: '100%' }
]
```

Update the highlights with your actual strengths:
```jsx
{
  title: 'Your Strength',
  description: 'Your description'
}
```

### 3. Update Skills Section

**File**: `src/components/Skills.jsx`

```jsx
const skillCategories = [
  {
    category: 'Your Category',
    skills: [
      { name: 'Skill Name', level: 95 },
      { name: 'Another Skill', level: 90 },
      // Add more skills...
    ]
  }
]
```

Add more categories or modify existing ones. Level is 0-100.

### 4. Add Your Projects

**File**: `src/components/Projects.jsx`

```jsx
const projects = [
  {
    id: 1,
    title: 'Project Name',
    description: 'Project description with features and impact',
    image: 'URL to project screenshot',
    technologies: ['React', 'Node.js', 'MySQL'],
    link: 'https://project-link.com',
    github: 'https://github.com/yourprofile/project'
  },
  // Add more projects...
]
```

**Image Tips**:
- Use high-quality screenshots (500x300px recommended)
- Host on Unsplash, Pexels, or your own server
- Ensure images load quickly

### 5. Update Work Experience

**File**: `src/components/Experience.jsx`

```jsx
const experiences = [
  {
    id: 1,
    role: 'Your Job Title',
    company: 'Company Name',
    period: '2022 - Present',
    description: 'Your responsibilities and highlights',
    achievements: [
      'Achievement 1',
      'Achievement 2',
      'Achievement 3'
    ]
  }
]
```

Add positions in reverse chronological order (most recent first).

### 6. Customize Contact Information

**File**: `src/components/Contact.jsx`

Update contact methods:
```jsx
const contactInfo = [
  {
    icon: FiMail,
    label: 'Email',
    value: 'your.email@example.com',
    link: 'mailto:your.email@example.com'
  },
  // Update phone and location...
]
```

Update social links:
```jsx
const socialLinks = [
  { icon: FiGithub, label: 'GitHub', url: 'https://github.com/yourprofile' },
  { icon: FiLinkedin, label: 'LinkedIn', url: 'https://linkedin.com/in/yourprofile' },
  // Add more social links...
]
```

### 7. Update Footer

**File**: `src/components/Footer.jsx`

Update links and services to match your offerings.

## 🎨 Customizing Colors

**File**: `src/index.css`

Edit the CSS variables in `:root`:

```css
:root {
  --primary: #1a1a2e;      /* Main dark color */
  --secondary: #16213e;    /* Secondary dark */
  --accent: #0f3460;       /* Professional blue */
  --highlight: #e94560;    /* Your brand color */
  --success: #16a34a;      /* Success/achievement */
  --light: #f8f9fa;        /* Light backgrounds */
}
```

**Color Suggestions**:
- Tech/Professional: Blues, purples, grays
- Creative: Vibrant colors, gradients
- Minimal: Black, white, single accent
- Warm: Oranges, reds, earth tones

## 🔗 Form Submission Setup

**File**: `src/components/Contact.jsx`

Currently, the form logs to console. To set up actual submission:

### Option 1: Using EmailJS

```javascript
import emailjs from '@emailjs/browser';

const handleSubmit = async (e) => {
  e.preventDefault();
  
  try {
    await emailjs.send(
      'YOUR_SERVICE_ID',
      'YOUR_TEMPLATE_ID',
      formData,
      'YOUR_PUBLIC_KEY'
    );
    setSubmitted(true);
  } catch (error) {
    console.error(error);
  }
};
```

### Option 2: Using Firebase

```javascript
import { db } from './firebase-config';
import { collection, addDoc } from 'firebase/firestore';

const handleSubmit = async (e) => {
  e.preventDefault();
  
  try {
    await addDoc(collection(db, 'messages'), formData);
    setSubmitted(true);
  } catch (error) {
    console.error(error);
  }
};
```

### Option 3: Backend API

```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  
  try {
    const response = await fetch('/api/send-message', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    
    if (response.ok) {
      setSubmitted(true);
    }
  } catch (error) {
    console.error(error);
  }
};
```

## 📸 Image Optimization

1. **Screenshot Images**:
   - Use tools like Snagit or ShareX
   - Keep consistent dimensions
   - Compress with TinyPNG or ImageOptim

2. **Free Image Resources**:
   - [Unsplash](https://unsplash.com)
   - [Pexels](https://pexels.com)
   - [Pixabay](https://pixabay.com)

3. **Hosting Images**:
   - GitHub (for project screenshots)
   - Cloudinary (free tier available)
   - Imgur (simple upload)

## 🚀 Deployment Customization

### Update Meta Tags

**File**: `index.html`

```html
<meta name="description" content="Your portfolio description" />
<meta name="keywords" content="Your skills and services" />
<title>Your Name - Portfolio</title>
```

### Add Analytics

Add to `src/main.jsx`:
```javascript
// Google Analytics
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  gtag('js', new Date());
  gtag('config', 'YOUR_ID');
</script>
```

## ✨ Advanced Customization

### Add Dark Mode Toggle

Create a new component for theme switching and manage with context.

### Add Blog Section

Create a new component for displaying blog posts.

### Add Testimonials

Add a testimonials section with client feedback.

### Add Resume Download

```jsx
<a href="/resume.pdf" download className="btn btn-primary">
  Download Resume
</a>
```

## 🧪 Testing Your Changes

1. **Local Testing**:
```bash
npm run dev
# Test all sections in browser
```

2. **Mobile Testing**:
   - Use Chrome DevTools
   - Test on actual devices
   - Check orientation changes

3. **Performance Check**:
   - Use Lighthouse
   - Check Core Web Vitals
   - Optimize images

## 📋 Pre-Launch Checklist

- [ ] All content is accurate and up-to-date
- [ ] Images are optimized and loading
- [ ] Links point to correct locations
- [ ] Mobile view works perfectly
- [ ] Form submission is configured
- [ ] Social links are correct
- [ ] No console errors
- [ ] Typography looks good
- [ ] Colors match your brand
- [ ] Accessibility is tested

## 🔒 Security Tips

1. Never commit sensitive data (emails, keys) to Git
2. Use environment variables for API keys
3. Validate form inputs on backend
4. Use HTTPS for deployment
5. Sanitize user input in forms

## 📝 Content Tips

- **Keep it concise**: Use bullet points, short paragraphs
- **Highlight achievements**: Focus on impact, not just tasks
- **Use action verbs**: Built, designed, optimized, deployed
- **Quantify results**: 45% improvement, 100K+ users
- **Show personality**: Let your voice shine through
- **Proofread**: Check for typos and grammar
- **Keep current**: Update regularly with recent projects

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [MDN Web Docs](https://developer.mozilla.org)
- [CSS Tricks](https://css-tricks.com)
- [Web.dev](https://web.dev)

---

Need help? Refer to component comments in the source code or the README.md file.
