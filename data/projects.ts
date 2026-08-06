export interface Product {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  image: string;
  github?: string;
  demo?: string;
  featured?: boolean;
  architecture?: string;
  status: "live" | "in-development" | "planned";
}

export const products: Product[] = [
  {
    id: "server-bot-reporter",
    title: "Server Bot Reporter",
    description:
      "A read-only Telegram bot for monitoring Linux server health, including CPU, RAM, disk, uptime, and Docker containers.",
    longDescription:
      "A feature-rich Telegram bot that integrates with monitoring systems to provide real-time alerts, server management commands, and deployment automation directly from Telegram. Built with Python and aiogram for maximum reliability.",
    tags: ["Python", "Docker", "Linux", "Telegram", "Monitoring"],
    image: "/images/server-bot.png",
    github: "https://github.com/samanqasempour/server-bot-reporter",
    featured: true,
    architecture:
      "Python-based microservice with aiogram framework, Docker containerization, and real-time system metrics collection.",
    status: "live",
  },
  {
    id: "dockerorbit",
    title: "DockerOrbit",
    description:
      "A friendly, no-nonsense guide to installing and using Docker - in English & Farsi.",
    longDescription:
      "A comprehensive Docker guide that covers installation, configuration, and best practices for containerization. Available in both English and Farsi for the global developer community.",
    tags: ["Docker", "Linux", "DevOps", "Documentation"],
    image: "/images/dockerorbit.png",
    github: "https://github.com/samanqasempour/DockerOrbit",
    status: "live",
  },
  {
    id: "singbox-vless-reality",
    title: "SingBox VLESS Reality",
    description:
      "A step-by-step guide to setting up a transparent VPN tunnel on Linux using sing-box with VLESS + Reality + gRPC.",
    longDescription:
      "A comprehensive guide for setting up secure VPN tunnels using sing-box with VLESS protocol, Reality encryption, and gRPC transport. Designed for privacy-focused developers.",
    tags: ["Linux", "VPN", "Security", "Networking"],
    image: "/images/singbox.png",
    github: "https://github.com/samanqasempour/singbox-vless-reality-setup",
    status: "live",
  },
  {
    id: "github-daily-activity",
    title: "GitHub Daily Activity",
    description:
      "Automatically create a daily GitHub contribution on Windows using Git and Task Scheduler.",
    longDescription:
      "An automation tool that keeps your GitHub contribution graph green by automatically creating daily commits. Uses Windows Task Scheduler for reliable execution.",
    tags: ["Shell", "Automation", "Git", "Windows"],
    image: "/images/github-activity.png",
    github: "https://github.com/samanqasempour/github-daily-activity",
    status: "live",
  },
  {
    id: "ice-cooler-3d",
    title: "Ice Cooler 3D",
    description:
      "3D view of ice cooler made with HTML5, CSS3, JavaScript, and Three.js.",
    longDescription:
      "An interactive 3D visualization of an ice cooler built with modern web technologies. Demonstrates proficiency in Three.js, 3D modeling, and web-based rendering.",
    tags: ["HTML5", "CSS3", "JavaScript", "Three.js", "3D"],
    image: "/images/ice-cooler.png",
    github: "https://github.com/samanqasempour/Ice-Cooler-3D",
    status: "live",
  },
];
