// ============================================
// PORTFOLIO CONFIGURATION
// Edit this file to update your portfolio content
// ============================================

export const personalInfo = {
  name: "Sarukesh Vairam",
  title: "Full Stack Developer & AI Enthusiast",
  tagline: "Building the future with code, one project at a time.",
  bio: `I'm a passionate developer with a love for creating innovative solutions. 
        My journey spans from web development to artificial intelligence, 
        always pushing the boundaries of what's possible with technology.`,
  email: "sarukeshray2912@gmail.com",
  location: "India",
};

export const socialLinks = {
  github: "https://github.com/sarukeshray",
  linkedin: "https://linkedin.com/in/sarukesh-vairam",
  email: "mailto:sarukeshray2912@gmail.com",
};

export const skills = {
  languages: [
    { name: "Python", level: 90, icon: "python" },
    { name: "Java", level: 85, icon: "java" },
    { name: "C", level: 80, icon: "c" },
  ],
  webDev: [
    { name: "MongoDB", level: 85, icon: "mongodb" },
    { name: "Express", level: 80, icon: "express" },
    { name: "React", level: 90, icon: "react" },
    { name: "Node.js", level: 85, icon: "nodejs" },
  ],
  aiml: [
    { name: "Machine Learning", level: 85, icon: "ml" },
    { name: "TensorFlow", level: 75, icon: "tensorflow" },
    { name: "Data Science", level: 80, icon: "datascience" },
  ],
};

export const projects = [
  {
    id: 1,
    title: "RoadFlow AI",
    description: "AI-powered road traffic flow optimization system that uses machine learning to predict and optimize traffic patterns in urban areas.",
    tech: ["Python", "TensorFlow", "React", "Node.js"],
    impact: "Reduced traffic congestion by 35%",
    github: "https://github.com/sarukeshray/roadflow-ai",
    featured: true,
  },
  {
    id: 2,
    title: "Progress Tracker",
    description: "A comprehensive personal progress tracking tool with visualizations, goal setting, and analytics to help users achieve their objectives.",
    tech: ["React", "Node.js", "MongoDB", "Chart.js"],
    impact: "Helped 500+ users track goals",
    github: "https://github.com/sarukeshray/progress-tracker",
    featured: true,
  },
];

export const experience = [
  // Add your experience entries here when you have them
  // Example:
  // {
  //   id: 1,
  //   role: "Software Engineer",
  //   company: "Tech Company",
  //   duration: "2024 - Present",
  //   description: "Working on cutting-edge projects...",
  //   highlights: ["Built X", "Led Y", "Improved Z"]
  // }
];

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];
