export const SITE_CONFIG = {
  name: "SMG",
  fullName: "Saman Qasempour",
  title: "Saman Qasempour | DevOps Engineer & AI Developer",
  description:
    "Personal portfolio of Saman Qasempour — DevOps Engineer & AI Developer building scalable infrastructure, automation systems, and AI-powered solutions.",
  url: "https://samansmg.ir",
  ogImage: "/og-image.png",
  email: "samann1389@gmail.com",
  links: {
    github: "https://github.com/SamanQasempour",
    linkedin: "https://linkedin.com/in/samansmg",
    instagram: "https://instagram.com/saman_s.m.g",
    telegram: "https://t.me/Saman_Qasempour",
  },
} as const;

export const NAV_LINKS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "journey", label: "Journey", href: "#journey" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export const COLORS = {
  background: "#0B0F19",
  surface: "#111827",
  primary: "#3B82F6",
  primaryLight: "#60A5FA",
  accent: "#6366F1",
  accentLight: "#818CF8",
  text: "#FFFFFF",
  textSecondary: "#94A3B8",
  border: "#1E293B",
  borderLight: "#334155",
} as const;

export const ABOUT = {
  mission:
    "I'm Saman — a developer who fell in love with how things work under the hood. My journey started with curiosity about servers and operating systems, and it grew into a passion for DevOps, AI, and building infrastructure that just works.",
  values: [
    {
      title: "Engineering Excellence",
      description: "Every system is built with precision and care.",
    },
    {
      title: "Reliability",
      description: "Systems that work, always. No compromises.",
    },
    {
      title: "Innovation",
      description: "Pushing boundaries of what's possible with technology.",
    },
    {
      title: "Simplicity",
      description: "Complex problems deserve simple, elegant solutions.",
    },
  ],
  stats: [
    { label: "Projects", value: "8+" },
    { label: "Technologies", value: "25+" },
    { label: "Experience", value: "3+" },
    { label: "Open Source", value: "6+" },
  ],
} as const;

export const TERMINAL_COMMANDS: Record<string, string[]> = {
  whoami: ["Saman Qasempour", "Role: DevOps Engineer & AI Developer", "Stack: Linux, Docker, Python, AI, Cloud", "Status: Building systems"],
  ls: ["projects/", "docker/", "linux/", "ai/", "cloud/"],
  status: ["All systems operational ✓", "Uptime: 99.9%", "Active projects: 3", "Last deploy: today"],
  help: ["Available commands:", "  whoami   - About me", "  ls       - List directories", "  status   - System status", "  skills   - Show tech stack", "  help     - Show this help"],
  skills: ["Linux, Docker, Kubernetes", "Python, TypeScript, Bash", "AWS, Terraform, Ansible", "Prometheus, Grafana", "AI: Ollama, Local LLMs"],
};

export const JOURNEY = [
  {
    year: "2024",
    title: "Started Programming Journey",
    description: "Began exploring programming, web development, and modern frameworks.",
  },
  {
    year: "2025",
    title: "Linux & Server Exploration",
    description: "Dived deep into Linux systems, server management, networking, and Docker containerization.",
  },
  {
    year: "2026",
    title: "DevOps & AI Development",
    description: "Building infrastructure automation, CI/CD pipelines, and AI-powered applications.",
  },
] as const;

export const INFRASTRUCTURE_LAB = [
  { icon: "Monitor", label: "Linux Servers" },
  { icon: "Container", label: "Docker Environment" },
  { icon: "Network", label: "Kubernetes" },
  { icon: "BarChart3", label: "Monitoring Stack" },
  { icon: "Brain", label: "Local AI Models" },
  { icon: "Settings", label: "Automation" },
] as const;
