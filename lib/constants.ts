export const SITE_CONFIG = {
  name: "SMG",
  fullName: "Saman Qasempour",
  title: "SMG | DevOps Engineer & Developer",
  description:
    "Premium digital identity platform showcasing DevOps engineering, software development, and modern technology products by Saman Qasempour.",
  url: "https://samansmg.ir",
  ogImage: "/og-image.png",
  links: {
    github: "https://github.com/samansmg",
    linkedin: "https://linkedin.com/in/samansmg",
    instagram: "https://instagram.com/samansmg",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
] as const;

export const COLORS = {
  background: "#0B0F19",
  surface: "#111827",
  primary: "#3B82F6",
  primaryLight: "#60A5FA",
  accent: "#8B5CF6",
  accentLight: "#A78BFA",
  text: "#FFFFFF",
  textSecondary: "#94A3B8",
  border: "#1E293B",
  borderLight: "#334155",
} as const;
