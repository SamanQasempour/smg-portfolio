export interface StackCategory {
  name: string;
  icon: string;
  skills: string[];
}

export const stackCategories: StackCategory[] = [
  {
    name: "Programming",
    icon: "Code",
    skills: ["Python", "JavaScript", "TypeScript", "HTML", "CSS", "Bash"],
  },
  {
    name: "Backend",
    icon: "Server",
    skills: ["Django", "REST API", "Node.js"],
  },
  {
    name: "DevOps",
    icon: "Container",
    skills: ["Linux", "Docker", "Kubernetes", "CI/CD", "GitHub Actions", "Terraform", "Ansible"],
  },
  {
    name: "Cloud",
    icon: "Cloud",
    skills: ["AWS", "Virtualization", "Server Management", "Monitoring"],
  },
  {
    name: "Monitoring",
    icon: "BarChart3",
    skills: ["Prometheus", "Grafana"],
  },
  {
    name: "AI",
    icon: "Brain",
    skills: ["AI Programming", "Local LLM", "Ollama", "AI Coding Tools"],
  },
];
