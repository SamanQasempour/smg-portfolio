export interface StackCategory {
  name: string;
  icon: string;
  skills: string[];
}

export const stackCategories: StackCategory[] = [
  {
    name: "DevOps & Cloud",
    icon: "Server",
    skills: [
      "Linux",
      "Docker",
      "Kubernetes",
      "Terraform",
      "Ansible",
      "AWS",
      "Nginx",
      "GitHub Actions",
    ],
  },
  {
    name: "Programming",
    icon: "Code",
    skills: [
      "Python",
      "Bash",
      "JavaScript",
      "TypeScript",
      "HTML5",
      "CSS3",
    ],
  },
  {
    name: "Monitoring & AI",
    icon: "Brain",
    skills: [
      "Prometheus",
      "Grafana",
      "MySQL",
      "PostgreSQL",
      "Redis",
      "AI Agents",
      "Automation",
    ],
  },
];
