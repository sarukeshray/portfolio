# Content Update Guide

This guide explains how to update all the content in your portfolio. All personal content is stored in a single configuration file for easy updates.

---

## Configuration File Location

All your personal information is in:
```
src/config/portfolio.ts
```

---

## Updating Personal Information

### Your Name and Bio

```typescript
export const personalInfo = {
  name: "Sarukesh Vairam",           // Your full name
  title: "Full Stack Developer & AI Enthusiast",  // Your title/role
  tagline: "Building the future with code...",    // Short tagline
  bio: `Your bio text here...`,      // About section description
  email: "sarukeshray2912@gmail.com", // Your email
  location: "India",                  // Your location
};
```

### Social Links

```typescript
export const socialLinks = {
  github: "https://github.com/sarukeshray",
  linkedin: "https://linkedin.com/in/sarukesh-vairam",
  email: "mailto:sarukeshray2912@gmail.com",
};
```

---

## Updating Your Photo

1. Replace the file at `src/assets/profile.png` with your new photo
2. For best results:
   - Use a square image (1:1 ratio)
   - Minimum 400x400 pixels
   - PNG or JPG format
   - Professional headshot recommended

---

## Adding/Updating Skills

Skills are organized by category. Each skill has:
- `name`: Display name
- `level`: Proficiency percentage (0-100)
- `icon`: Icon identifier (see available icons below)

```typescript
export const skills = {
  languages: [
    { name: "Python", level: 90, icon: "python" },
    { name: "Java", level: 85, icon: "java" },
    // Add more languages here
  ],
  webDev: [
    { name: "React", level: 90, icon: "react" },
    // Add more web tech here
  ],
  aiml: [
    { name: "Machine Learning", level: 85, icon: "ml" },
    // Add more AI/ML skills here
  ],
};
```

### Available Icons
- `python`, `java`, `c`, `javascript`, `typescript`
- `react`, `nodejs`, `mongodb`, `express`
- `ml`, `tensorflow`, `datascience`

To add a new icon, update the `skillIcons` object in `src/components/sections/Skills.tsx`.

---

## Adding Projects

Each project has these properties:

```typescript
export const projects = [
  {
    id: 1,                           // Unique ID (increment for new projects)
    title: "RoadFlow AI",            // Project name
    description: "Description...",   // What it does (2-3 sentences)
    tech: ["Python", "React"],       // Technologies used
    impact: "Reduced traffic by 35%", // Key achievement or metric
    github: "https://github.com/...", // GitHub link
    featured: true,                  // Show on homepage? true/false
  },
  // Add more projects here
];
```

### Tips for Projects
- Keep descriptions concise (2-3 sentences)
- Include measurable impact when possible
- Use 3-5 tech tags per project
- Set `featured: true` for your best 2-4 projects

---

## Adding Experience

When you have work experience to add:

```typescript
export const experience = [
  {
    id: 1,
    role: "Software Engineer",        // Your job title
    company: "Tech Company",          // Company name
    duration: "2024 - Present",       // Time period
    description: "Brief description of role...",
    highlights: [                     // Key achievements (optional)
      "Built feature X",
      "Led team of Y",
      "Improved Z by 40%"
    ]
  },
  // Add more experience entries here
];
```

### Tips for Experience
- Most recent experience first
- Include 2-4 highlights per role
- Use action verbs (Built, Led, Improved, etc.)
- Quantify achievements when possible

---

## Updating Navigation

To add or modify navigation links:

```typescript
export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];
```

---

## Adding a Resume Download

1. Add your resume PDF to `public/resume.pdf`
2. Add a download button in the Hero section or Contact section:

```tsx
<a href="/resume.pdf" download className="...">
  Download Resume
</a>
```

---

## Changing Colors

The color scheme is defined in `src/index.css`. Key colors:

```css
--primary: 270 91% 65%;     /* Purple - main accent */
--accent: 330 81% 60%;      /* Magenta - secondary accent */
--background: 240 10% 4%;   /* Dark background */
```

To change the theme color, update the HSL values. [HSL Color Picker](https://hslpicker.com)

---

## Quick Reference

| What to Change | Where to Edit |
|----------------|---------------|
| Name, bio, email | `src/config/portfolio.ts` → `personalInfo` |
| Social links | `src/config/portfolio.ts` → `socialLinks` |
| Profile photo | Replace `src/assets/profile.png` |
| Skills | `src/config/portfolio.ts` → `skills` |
| Projects | `src/config/portfolio.ts` → `projects` |
| Experience | `src/config/portfolio.ts` → `experience` |
| Colors | `src/index.css` |
| Fonts | `tailwind.config.ts` → `fontFamily` |

---

## Need More Help?

If you need to make more advanced customizations:
1. Components are in `src/components/`
2. Section components are in `src/components/sections/`
3. The main page layout is in `src/pages/Index.tsx`

All components use Tailwind CSS for styling and Framer Motion for animations.
