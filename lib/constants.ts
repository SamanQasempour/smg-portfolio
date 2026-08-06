export const SITE_CONFIG = {
  name: "SMG",
  fullName: "Saman Qasempour",
  title: "SMG | Building the Future of Technology",
  description:
    "SMG is a technology brand focused on building reliable systems, DevOps automation, and modern digital products. Engineering the future of infrastructure.",
  url: "https://samansmg.ir",
  ogImage: "/og-image.png",
  email: "hello@samansmg.ir",
  links: {
    github: "https://github.com/SamanQasempour",
    linkedin: "https://linkedin.com/in/samansmg",
    instagram: "https://instagram.com/saman_s.m.g",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#products" },
  { label: "Stack", href: "#stack" },
  { label: "About", href: "#about" },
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

export const ABOUT = {
  mission:
    "Building reliable systems and modern technology products that make a real difference. SMG is engineering the future of infrastructure.",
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
    { label: "Products", value: "5+" },
    { label: "Technologies", value: "20+" },
    { label: "Experience", value: "2+" },
    { label: "Open Source", value: "8" },
  ],
} as const;
