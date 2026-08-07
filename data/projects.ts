export interface Project {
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

export const projects: Project[] = [
  {
    id: "nexusops",
    title: "NexusOps",
    description:
      "AI-powered DevOps Control Center for managing infrastructure, servers, Docker environments, logs, monitoring and automation.",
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
      "Personal developer portfolio website representing Saman's technical journey, projects and skills.",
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
      "A read-only Telegram bot for monitoring Linux server health, including CPU, RAM, disk, uptime, and Docker containers.",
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
      "A friendly, no-nonsense guide to installing and using Docker - in English & Farsi.",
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
      "Hands-on infrastructure experiments including Linux servers, virtualization, containers, networking, automation and monitoring.",
    longDescription:
      "A personal lab environment for experimenting with Linux servers, Docker, Kubernetes, virtualization, networking, and monitoring stacks. Designed for hands-on learning and testing.",
    tags: ["Linux", "Docker", "Virtualization", "Cloud"],
    image: "/images/infra-lab.png",
    status: "live",
  },
];
