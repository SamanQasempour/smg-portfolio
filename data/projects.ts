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
}

export const projects: Project[] = [
  {
    id: "nexusops",
    title: "NexusOps",
    description:
      "Modern DevOps Control Center designed to monitor infrastructure, containers and automation workflows.",
    longDescription:
      "A comprehensive DevOps dashboard that provides real-time monitoring of containers, infrastructure health, and automated deployment pipelines. Built with modern technologies for maximum reliability and performance.",
    tags: ["Docker", "Linux", "Python", "Automation", "Monitoring", "AI"],
    image: "/images/nexusops.png",
    github: "https://github.com/samansmg/nexusops",
    demo: "https://nexusops.samansmg.ir",
    featured: true,
    architecture:
      "Microservices architecture with real-time WebSocket connections, container orchestration monitoring, and AI-powered anomaly detection.",
  },
  {
    id: "smart-shift-scheduler",
    title: "Smart Shift Scheduler",
    description:
      "Intelligent shift scheduling system with automated conflict resolution and optimization.",
    longDescription:
      "An AI-powered scheduling platform that automates shift planning, resolves conflicts, and optimizes workforce allocation based on various constraints and preferences.",
    tags: ["Python", "Django", "Automation", "AI"],
    image: "/images/shift-scheduler.png",
    github: "https://github.com/samansmg/smart-shift-scheduler",
  },
  {
    id: "telegram-devops-bot",
    title: "Telegram DevOps Bot",
    description:
      "Telegram bot for DevOps automation, monitoring alerts, and infrastructure management.",
    longDescription:
      "A feature-rich Telegram bot that integrates with monitoring systems to provide real-time alerts, server management commands, and deployment automation directly from Telegram.",
    tags: ["Python", "Docker", "Linux", "Automation"],
    image: "/images/telegram-bot.png",
    github: "https://github.com/samansmg/telegram-devops-bot",
  },
  {
    id: "infra-automation",
    title: "Infrastructure Automation",
    description:
      "End-to-end infrastructure automation with Terraform and Ansible for cloud deployments.",
    longDescription:
      "A complete infrastructure-as-code solution that automates cloud resource provisioning, configuration management, and deployment workflows across multiple environments.",
    tags: ["Terraform", "Ansible", "Linux", "Docker"],
    image: "/images/infra-auto.png",
    github: "https://github.com/samansmg/infra-automation",
  },
  {
    id: "server-monitoring",
    title: "Server Monitoring System",
    description:
      "Real-time server monitoring with alerts, dashboards, and performance analytics.",
    longDescription:
      "A comprehensive monitoring solution that tracks server health, network performance, and application metrics with intelligent alerting and beautiful dashboards.",
    tags: ["Python", "Monitoring", "Docker", "Linux"],
    image: "/images/server-monitoring.png",
    github: "https://github.com/samansmg/server-monitoring",
  },
];
