import { Github, Linkedin, Mail, Phone } from "lucide-react";

export const contacts = [
  { label: "GitHub", icon: Github, text: "sarukeshray", href: "https://github.com/sarukeshray" },
  { label: "LinkedIn", icon: Linkedin, text: "Sarukesh Vairam", href: "https://www.linkedin.com/in/sarukesh-vairam/" },
  { label: "Email", icon: Mail, text: "sarukeshray2912@gmail.com", href: "mailto:sarukeshray2912@gmail.com" },
  { label: "Phone", icon: Phone, text: "+91 97515 18210", href: "tel:+919751518210" },
];

export const projects = [
  {
    name: "RoadFlow AI",
    category: "Computer vision · Android",
    description: "A phone camera spots potholes, cracks and manholes. RoadFlow scores each road on the device and uses reports from drivers to suggest safer routes.",
    stack: ["Kotlin", "YOLOv8", "TensorFlow Lite", "Firebase"],
    repo: "RoadFlow-AI",
    image: "road",
    accent: "#a8f7c3",
  },
  {
    name: "Progress Tracker",
    category: "Fitness · Android",
    description: "Plan a workout by muscle group, log the weight and reps for each set, and time the rest between sets. Compare weeks to see how your lifts are progressing.",
    stack: ["Kotlin", "Android", "Cloud Firestore"],
    repo: "progress-tracker",
    image: "gym",
    accent: "#b6b4ff",
  },
  {
    name: "Calorie Balance Tracker",
    category: "Nutrition · Android",
    description: "Track Indian meals, scan packaged foods and save the combinations you eat often. A weekly calorie budget shows how each meal fits your goal.",
    stack: ["React Native", "Expo", "TypeScript"],
    repo: "Calorie-Balance-Tracker",
    image: "food",
    accent: "#ffb17d",
  },
  {
    name: "PRAHARI",
    category: "SIH 2026 proposal · MVP",
    description: "A review tool for public works funded through MPLADS. It flags risks before approval, tracks construction and checks the final handover. Human reviewers decide what to do with each flag.",
    stack: ["React", "TypeScript", "FastAPI", "SQLAlchemy"],
    repo: "PRAHARI",
    image: "city",
    accent: "#98d9ff",
  },
];
