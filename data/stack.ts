export interface StackCategory {
  name: string;
  icon: string;
  skills: string[];
}

export const stackCategories: StackCategory[] = [
  {
    name: "DevOps",
    icon: "Server",
    skills: ["Linux", "Docker", "Kubernetes", "Terraform", "Ansible"],
  },
  {
    name: "Development",
    icon: "Code",
    skills: ["Python", "Django", "JavaScript", "React", "TypeScript"],
  },
  {
    name: "AI & Automation",
    icon: "Brain",
    skills: ["LLM", "AI Agents", "Automation", "Monitoring"],
  },
];
