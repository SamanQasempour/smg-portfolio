export type Locale = "en" | "fa";

export interface Translations {
  nav: {
    home: string;
    products: string;
    stack: string;
    about: string;
    contact: string;
  };
  hero: {
    badge: string;
    title1: string;
    titleHighlight: string;
    title2: string;
    description: string;
    cta1: string;
    cta2: string;
  };
  featured: {
    label: string;
    serverMonitoring: string;
    architecture: string;
    sourceCode: string;
    liveDemo: string;
  };
  products: {
    label: string;
    title: string;
    titleHighlight: string;
    description: string;
    code: string;
    demo: string;
    statuses: {
      live: string;
      inDevelopment: string;
      planned: string;
    };
  };
  stack: {
    label: string;
    title: string;
    titleHighlight: string;
    description: string;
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
    whyTitle: string;
    whyHighlight: string;
    whyDescription: string;
    stats: {
      focus: string;
      reliability: string;
      openSource: string;
    };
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
    products: "Products",
    stack: "Stack",
    about: "About",
    contact: "Contact",
  },
  hero: {
    badge: "Building the future of technology",
    title1: "Building",
    titleHighlight: "Reliable Systems",
    title2: "and Digital Products.",
    description:
      "SMG is a technology brand focused on infrastructure, automation, and modern digital products. We engineer systems that work.",
    cta1: "View Products",
    cta2: "Contact Us",
  },
  featured: {
    label: "Featured Product",
    serverMonitoring: "Server Monitoring Bot",
    architecture: "Architecture",
    sourceCode: "Source Code",
    liveDemo: "Live Demo",
  },
  products: {
    label: "Products",
    title: "Built with",
    titleHighlight: "Purpose",
    description:
      "Real products that solve real problems. Each product is engineered for reliability, performance, and scale.",
    code: "Code",
    demo: "Demo",
    statuses: {
      live: "Live",
      inDevelopment: "In Development",
      planned: "Planned",
    },
  },
  stack: {
    label: "Tech Stack",
    title: "Technologies We",
    titleHighlight: "Work With",
    description:
      "A curated collection of technologies and tools we use to build reliable, scalable systems and modern applications.",
  },
  about: {
    label: "About Us",
    title: "Engineering the",
    titleHighlight: "Future of Infrastructure",
    description:
      "Building reliable systems and modern technology products that make a real difference. SMG is engineering the future of infrastructure.",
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
    whyTitle: "Why",
    whyHighlight: "SMG",
    whyDescription:
      "We believe in building technology that matters. Every product is engineered with precision, every system is designed for reliability, and every solution is crafted for scale. This is not just engineering — this is building the future.",
    stats: {
      focus: "Engineering Focus",
      reliability: "System Reliability",
      openSource: "Source First",
    },
  },
  contact: {
    label: "Get In Touch",
    title: "Ready to build",
    titleHighlight: "something?",
    description: "Let's connect and build the future together.",
    email: "Or email us directly at",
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
    products: "محصولات",
    stack: "تکنولوژی",
    about: "درباره ما",
    contact: "تماس",
  },
  hero: {
    badge: "ساختن آینده فناوری",
    title1: "ساختن",
    titleHighlight: "سیستم‌های قابل اعتماد",
    title2: "و محصولات دیجیتال.",
    description:
      "SMG یک برند فناوری است که بر زیرساخت، اتوماسیون و محصولات دیجیتال مدرن تمرکز دارد. ما سیستم‌هایی می‌سازیم که کار می‌کنند.",
    cta1: "مشاهده محصولات",
    cta2: "تماس با ما",
  },
  featured: {
    label: "محصول ویژه",
    serverMonitoring: "بات مانیتورینگ سرور",
    architecture: "معماری",
    sourceCode: "کد منبع",
    liveDemo: "نسخه زنده",
  },
  products: {
    label: "محصولات",
    title: "ساخته شده با",
    titleHighlight: "هدف",
    description:
      "محصولات واقعی که مشکلات واقعی را حل می‌کنند. هر محصول برای قابلیت اطمینان، عملکرد و مقیاس‌پذیری طراحی شده است.",
    code: "کد",
    demo: "نسخه نمایشی",
    statuses: {
      live: "فعال",
      inDevelopment: "در حال توسعه",
      planned: "برنامه‌ریزی شده",
    },
  },
  stack: {
    label: "تکنولوژی‌ها",
    title: "تکنولوژی‌هایی که",
    titleHighlight: "با آنها کار می‌کنیم",
    description:
      "مجموعه‌ای گزیده از تکنولوژی‌ها و ابزارهایی که برای ساخت سیستم‌های قابل اعتماد و مقیاس‌پذیر استفاده می‌کنیم.",
  },
  about: {
    label: "درباره ما",
    title: "مهندسی",
    titleHighlight: "آینده زیرساخت",
    description:
      "ساختن سیستم‌های قابل اعتماد و محصولات فناوری مدرن که تفاوت واقعی ایجاد می‌کنند. SMG در حال مهندسی آینده زیرساخت است.",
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
    whyTitle: "چرا",
    whyHighlight: "SMG",
    whyDescription:
      "ما به ساختن فناوری‌ای که اهمیت دارد باور داریم. هر محصول با دقت مهندسی شده، هر سیستم برای قابلیت اطمینان طراحی شده و هر راه‌حل برای مقیاس ساخته شده است. این فقط مهندسی نیست — این ساختن آینده است.",
    stats: {
      focus: "تمرکز مهندسی",
      reliability: "قابلیت اطمینان سیستم",
      openSource: "اول سورس باز",
    },
  },
  contact: {
    label: "ارتباط با ما",
    title: "آماده‌اید بسازید",
    titleHighlight: "چیزی؟",
    description: "بیایید متصل شویم و آینده را با هم بسازیم.",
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
