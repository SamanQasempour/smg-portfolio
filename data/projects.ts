export interface Project {
  id: string;
  title: string;
  description: string;
  descriptionFa: string;
  longDescription: string;
  tags: string[];
  image: string;
  github?: string;
  demo?: string;
  featured?: boolean;
  architecture?: string;
  status: "live" | "in-development" | "planned";
}

export const projects: Project[] = [
  {
    id: "nexusops",
    title: "NexusOps",
    description:
      "AI-powered DevOps Control Center — managing infrastructure, servers, Docker, logs, monitoring and automation from one place.",
    descriptionFa:
      "مرکز کنترل DevOps مبتنی بر AI برای مدیریت زیرساخت، سرورها، Docker، لاگ‌ها، مانیتورینگ و اتوماسیون در یک محیط.",
    longDescription:
      "A comprehensive DevOps platform that combines AI intelligence with infrastructure management. NexusOps provides real-time monitoring, automated deployments, log analysis, and intelligent alerting for modern infrastructure.",
    tags: ["Next.js", "TypeScript", "Docker", "DevOps", "AI"],
    image: "/images/nexusops.png",
    github: "https://github.com/SamanQasempour/NexusOps",
    featured: true,
    status: "in-development",
  },
  {
    id: "smg-portfolio",
    title: "SMG Portfolio",
    description:
      "Personal brand website built with Next.js, TypeScript, and Tailwind CSS. Bilingual, RTL-ready, with glassmorphism UI and interactive terminal.",
    descriptionFa:
      "وب‌سایت برند شخصی ساخته‌شده با Next.js، TypeScript و Tailwind CSS؛ دوزبانه، آماده RTL و مجهز به رابط شیشه‌ای و ترمینال تعاملی.",
    longDescription:
      "A premium personal brand website built with Next.js, TypeScript, and Tailwind CSS. Features bilingual support, RTL layout, glassmorphism UI, and interactive terminal component.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    image: "/images/portfolio.png",
    github: "https://github.com/SamanQasempour/smg-portfolio",
    demo: "https://samansmg.ir",
    status: "live",
  },
  {
    id: "server-bot-reporter",
    title: "Server Bot Reporter",
    description:
      "Read-only Telegram bot for monitoring Linux servers — CPU, RAM, disk, uptime, and Docker containers at a glance.",
    descriptionFa:
      "ربات تلگرامی فقط‌خواندنی برای پایش سرورهای Linux؛ نمایش CPU، RAM، دیسک، uptime و کانتینرهای Docker در یک نگاه.",
    longDescription:
      "A feature-rich Telegram bot that integrates with monitoring systems to provide real-time alerts, server management commands, and deployment automation directly from Telegram.",
    tags: ["Python", "Docker", "Linux", "Telegram", "Monitoring"],
    image: "/images/server-bot.png",
    github: "https://github.com/samanqasempour/server-bot-reporter",
    status: "live",
  },
  {
    id: "dockerorbit",
    title: "DockerOrbit",
    description:
      "A practical guide to Docker — install, configure, and master containers. Available in English & Farsi.",
    descriptionFa:
      "راهنمای کاربردی Docker برای نصب، پیکربندی و تسلط بر کانتینرها؛ به زبان‌های انگلیسی و فارسی.",
    longDescription:
      "A comprehensive Docker guide that covers installation, configuration, and best practices for containerization. Available in both English and Farsi for the global developer community.",
    tags: ["Docker", "Linux", "DevOps", "Documentation"],
    image: "/images/dockerorbit.png",
    github: "https://github.com/samanqasempour/DockerOrbit",
    status: "live",
  },
  {
    id: "infrastructure-lab",
    title: "Infrastructure Lab",
    description:
      "Hands-on lab for Linux servers, Docker, Kubernetes, networking, automation, and monitoring experiments.",
    descriptionFa:
      "آزمایشگاه عملی برای سرورهای Linux، Docker، Kubernetes، شبکه، اتوماسیون و آزمایش‌های مانیتورینگ.",
    longDescription:
      "A personal lab environment for experimenting with Linux servers, Docker, Kubernetes, virtualization, networking, and monitoring stacks. Designed for hands-on learning and testing.",
    tags: ["Linux", "Docker", "Virtualization", "Cloud"],
    image: "/images/infra-lab.png",
    status: "live",
  },
];
