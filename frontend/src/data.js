import pythonIcon from "./assets/nightbreach_gui_assets/skills/python_icon.png";
import javaIcon from "./assets/nightbreach_gui_assets/skills/java_icon.png";
import javascriptIcon from "./assets/nightbreach_gui_assets/skills/javascript_icon.png";
import reactIcon from "./assets/nightbreach_gui_assets/skills/react_icon.png";
import linuxIcon from "./assets/nightbreach_gui_assets/skills/linux_icon.png";
import dockerIcon from "./assets/nightbreach_gui_assets/skills/docker_icon.png";
import networkingIcon from "./assets/nightbreach_gui_assets/skills/networking_icon.png";
import cybersecurityIcon from "./assets/nightbreach_gui_assets/skills/cybersecurity_icon.png";

export const navigationItems = [
  { id: "home", label: "Home", icon: "home" },
  { id: "about", label: "About", icon: "about" },
  { id: "skills", label: "Skills", icon: "skills" },
  { id: "projects", label: "Projects", icon: "projects" },
  { id: "experience", label: "Experience", icon: "experience" },
  { id: "certifications", label: "Certifications", icon: "certifications" },
  { id: "blog", label: "Blog", icon: "blog" },
  { id: "contact", label: "Contact", icon: "contact" },
];

export const skillItems = [
  { name: "Python", image: pythonIcon, category: "Programming" },
  { name: "Java", image: javaIcon, category: "Programming" },
  { name: "JavaScript", image: javascriptIcon, category: "Frontend" },
  { name: "React", image: reactIcon, category: "Frontend" },
  { name: "Linux", image: linuxIcon, category: "Systems" },
  { name: "Docker", image: dockerIcon, category: "Infrastructure" },
  { name: "Networking", image: networkingIcon, category: "Infrastructure" },
  { name: "Cybersecurity", image: cybersecurityIcon, category: "Security" },
];

export const activityItems = [
  { title: "Completed: Web Security Challenge", time: "2h ago", icon: "check" },
  { title: "Earned: Top 5% Ranking", time: "1d ago", icon: "trophy" },
  { title: "Pushed new update to NightBreach", time: "2d ago", icon: "code" },
  { title: "Obtained: Security+ Certificate", time: "3d ago", icon: "award" },
];

export const featuredProjectInfo = {
  nightbreach: {
    description: "Advanced Cybersecurity Learning Platform",
    icon: "shield",
  },
  securevault: {
    description: "File Encryption System",
    icon: "lock",
  },
  phishguard: {
    description: "Phishing URL Detector",
    icon: "fish",
  },
};

export const socialLinks = [
  { name: "GitHub", href: "https://github.com/DawitMulugeta23", icon: "github" },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/dawit-mulugeta-219a89364",
    icon: "linkedin",
  },
  { name: "YouTube", href: "https://youtube.com", icon: "youtube" },
  { name: "Telegram", href: "https://t.me/Ye_23_C", icon: "telegram" },
];
