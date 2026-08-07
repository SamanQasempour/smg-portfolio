export type Locale = "en" | "fa";

export interface Translations {
  nav: {
    home: string;
    about: string;
    skills: string;
    projects: string;
    journey: string;
    contact: string;
  };
  hero: {
    badge: string;
    name: string;
    role: string;
    description: string;
    cta1: string;
    cta2: string;
  };
  terminal: {
    title: string;
    prompt: string;
    placeholder: string;
  };
  about: {
    label: string;
    title: string;
    titleHighlight: string;
    description: string;
    values: {
      engineering: { title: string; description: string };
      reliability: { title: string; description: string };
      innovation: { title: string; description: string };
      simplicity: { title: string; description: string };
    };
    stats: {
      projects: string;
      technologies: string;
      experience: string;
      openSource: string;
    };
  };
  skills: {
    label: string;
    title: string;
    titleHighlight: string;
    description: string;
    categories: {
      programming: string;
      backend: string;
      devops: string;
      cloud: string;
      monitoring: string;
      ai: string;
    };
  };
  projects: {
    label: string;
    title: string;
    titleHighlight: string;
    description: string;
    github: string;
    live: string;
  };
  infrastructure: {
    label: string;
    title: string;
    titleHighlight: string;
    description: string;
  };
  journey: {
    label: string;
    title: string;
    titleHighlight: string;
    description: string;
    current: string;
  };
  contact: {
    label: string;
    title: string;
    titleHighlight: string;
    description: string;
    email: string;
    emailLabel: string;
  };
  footer: {
    rights: string;
    builtWith: string;
    and: string;
  };
}

export const en: Translations = {
  nav: {
    home: "Home",
    about: "About",
    skills: "Skills",
    projects: "Projects",
    journey: "Journey",
    contact: "Contact",
  },
  hero: {
    badge: "DevOps Engineer & AI Developer",
    name: "Saman Qasempour",
    role: "DevOps Engineer & AI Developer",
    description:
      "Building scalable infrastructure, automation systems and AI-powered solutions.",
    cta1: "View Projects",
    cta2: "Get in Touch",
  },
  terminal: {
    title: "Terminal",
    prompt: "saman@smg:~$",
    placeholder: "Type a command...",
  },
  about: {
    label: "About Me",
    title: "Passionate about",
    titleHighlight: "DevOps & AI",
    description:
      "Saman Qasempour is a developer passionate about DevOps, Artificial Intelligence, and modern software infrastructure. He builds reliable systems using Linux, Docker, automation tools, cloud technologies, and modern programming frameworks.",
    values: {
      engineering: {
        title: "Engineering Excellence",
        description: "Every system is built with precision and care.",
      },
      reliability: {
        title: "Reliability",
        description: "Systems that work, always. No compromises.",
      },
      innovation: {
        title: "Innovation",
        description: "Pushing boundaries of what's possible with technology.",
      },
      simplicity: {
        title: "Simplicity",
        description: "Complex problems deserve simple, elegant solutions.",
      },
    },
    stats: {
      projects: "Projects",
      technologies: "Technologies",
      experience: "Years Experience",
      openSource: "Open Source",
    },
  },
  skills: {
    label: "Skills",
    title: "Technologies I",
    titleHighlight: "Work With",
    description:
      "A curated collection of technologies and tools I use to build reliable, scalable systems and modern applications.",
    categories: {
      programming: "Programming",
      backend: "Backend",
      devops: "DevOps",
      cloud: "Cloud",
      monitoring: "Monitoring",
      ai: "AI",
    },
  },
  projects: {
    label: "Projects",
    title: "Featured",
    titleHighlight: "Projects",
    description:
      "Real projects that solve real problems. Each project is engineered for reliability, performance, and scale.",
    github: "GitHub",
    live: "Live",
  },
  infrastructure: {
    label: "Infrastructure Lab",
    title: "SMG",
    titleHighlight: "Infrastructure Lab",
    description:
      "A personal lab environment for experimenting with servers, containers, orchestration, monitoring, and local AI models.",
  },
  journey: {
    label: "Journey",
    title: "My",
    titleHighlight: "Journey",
    description:
      "A timeline of growth, learning, and building — from first lines of code to engineering scalable infrastructure.",
    current: "Building products & improving engineering skills",
  },
  contact: {
    label: "Contact",
    title: "Let's build",
    titleHighlight: "something amazing",
    description:
      "Have a project in mind? Let's connect and build the future together.",
    email: "Or email me directly at",
    emailLabel: "Send email",
  },
  footer: {
    rights: "All rights reserved.",
    builtWith: "Built with",
    and: "&",
  },
};

export const fa: Translations = {
  nav: {
    home: "خانه",
    about: "درباره من",
    skills: "مهارت‌ها",
    projects: "پروژه‌ها",
    journey: "سفر",
    contact: "تماس",
  },
  hero: {
    badge: "مهندس DevOps و توسعه‌دهنده AI",
    name: "Saman Qasempour",
    role: "مهندس DevOps و توسعه‌دهنده AI",
    description:
      "ساختن زیرساخت مقیاس‌پذیر، سیستم‌های اتوماسیون و راه‌حل‌های مبتنی بر هوش مصنوعی.",
    cta1: "مشاهده پروژه‌ها",
    cta2: "ارتباط با من",
  },
  terminal: {
    title: "ترمینال",
    prompt: "saman@smg:~$",
    placeholder: "دستوری تایپ کنید...",
  },
  about: {
    label: "درباره من",
    title: "علاقه‌مند به",
    titleHighlight: "DevOps و AI",
    description:
      "سaman قاسمپور توسعه‌دهنده‌ای علاقه‌مند به DevOps، هوش مصنوعی و زیرساخت نرم‌افزار مدرن است. او سیستم‌های قابل اعتمادی با استفاده از لینوکس، داکر، ابزارهای اتوماسیون، تکنولوژی‌های ابری و فریم‌ورک‌های مدرن برنامه‌نویسی می‌سازد.",
    values: {
      engineering: {
        title: "برتری مهندسی",
        description: "هر سیستم با دقت و مراقبت ساخته شده است.",
      },
      reliability: {
        title: "قابلیت اطمینان",
        description: "سیستم‌هایی که همیشه کار می‌کنند. بدون سازش.",
      },
      innovation: {
        title: "نوآوری",
        description: "پیشبرد مرزهای آنچه با فناوری ممکن است.",
      },
      simplicity: {
        title: "سادگی",
        description: "مشکلات پیچیده شایسته راه‌حل‌های ساده و ظریف هستند.",
      },
    },
    stats: {
      projects: "پروژه‌ها",
      technologies: "تکنولوژی‌ها",
      experience: "سال تجربه",
      openSource: "سورس باز",
    },
  },
  skills: {
    label: "مهارت‌ها",
    title: "تکنولوژی‌هایی که",
    titleHighlight: "با آنها کار می‌کنم",
    description:
      "مجموعه‌ای گزیده از تکنولوژی‌ها و ابزارهایی که برای ساخت سیستم‌های قابل اعتماد و مقیاس‌پذیر استفاده می‌کنم.",
    categories: {
      programming: "برنامه‌نویسی",
      backend: "بک‌اند",
      devops: "دواپس",
      cloud: "ابر",
      monitoring: "مانیتورینگ",
      ai: "هوش مصنوعی",
    },
  },
  projects: {
    label: "پروژه‌ها",
    title: "پروژه‌های",
    titleHighlight: "ویژه",
    description:
      "پروژه‌های واقعی که مشکلات واقعی را حل می‌کنند. هر پروژه برای قابلیت اطمینان، عملکرد و مقیاس مهندسی شده است.",
    github: "گیت‌هاب",
    live: "زنده",
  },
  infrastructure: {
    label: "آزمایشگاه زیرساخت",
    title: "آزمایشگاه",
    titleHighlight: "زیرساخت SMG",
    description:
      "محیط آزمایشگاهی شخصی برای آزمایش با سرورها، کانتینرها، اورکستریشن، مانیتورینگ و مدل‌های هوش مصنوعی محلی.",
  },
  journey: {
    label: "سفر",
    title: "سفر",
    titleHighlight: "من",
    description:
      "زمانبندی رشد، یادگیری و ساختن — از اولین خطوط کد تا مهندسی زیرساخت مقیاس‌پذیر.",
    current: "ساختن محصولات و بهبود مهارت‌های مهندسی",
  },
  contact: {
    label: "تماس",
    title: "بیایید با هم",
    titleHighlight: "چیزی شگفت‌انگیز بسازیم",
    description:
      "پروژه‌ای در ذهن دارید؟ بیایید متصل شویم و آینده را با هم بسازیم.",
    email: "یا مستقیماً ایمیل بزنید",
    emailLabel: "ارسال ایمیل",
  },
  footer: {
    rights: "تمامی حقوق محفوظ است.",
    builtWith: "ساخته شده با",
    and: "و",
  },
};

export function getTranslations(locale: Locale): Translations {
  return locale === "en" ? en : fa;
}
