// ============================================
// PORTFOLIO CONFIGURATION
// Edit this file to update your portfolio content
// ============================================

export const personalInfo = {
  name: "Sarukesh Vairam",
  title: "Student developer , ML enthusiast , making projects that solve real world problems",
  tagline: "Building the future with code, one project at a time.",
  bio: `B.Tech Information Technology student with strong hands-on experience in Data Structures, Machine Learning, and Full-Stack Web Development. Independently built and deployed multiple end-to-end applications, including a real-time collaboration platform, AI based women safety software solution and a machine-learning–based sign language translator. Finalist in national-level hackathons (VIT Vellore, IIT Madras). Seeking Software Engineering / AI internships in high-impact engineering teams.`,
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
    description: "An Android app that detects road damage on the device, scores road health and helps drivers route around hazards.",
    tech: ["Kotlin", "Android", "TensorFlow Lite"],
    highlight: "On-device road damage detection",
    github: "https://github.com/sarukeshray/RoadFlow-AI",
    featured: true,
  },
  {
    id: 2,
    title: "Progress Tracker",
    description: "Build workout plans by muscle group, log sets, reps and weights, and time rests between sets. Compare weekly performance and track changes in body weight.",
    tech: ["Android", "Kotlin", "Cloud Firestore"],
    highlight: "Android workout log",
    github: "https://github.com/sarukeshray/progress-tracker/tree/main",
    featured: true,
  },
  {
    id: 3,
    title: "PRAHARI",
    description: "Screens proposed public works under MPLADS for risks, monitors projects after approval and checks whether completed assets were handed over. Human reviewers decide how to act on each flag.",
    tech: ["React", "TypeScript", "FastAPI", "SQLAlchemy"],
    highlight: "SIH 2026 proposal · MVP",
    github: "https://github.com/sarukeshray/PRAHARI",
    featured: true,
  },
  {
    id: 4,
    title: "CV-Control",
    description: "A webcam tracks your hand in real time so you can move the pointer, click and scroll on Windows without a physical mouse.",
    tech: ["Python", "OpenCV", "MediaPipe", "PyAutoGUI"],
    highlight: "Gesture control for Windows",
    github: "https://github.com/sarukeshray/CV-Control",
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
