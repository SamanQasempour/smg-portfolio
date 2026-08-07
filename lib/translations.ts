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
    interestsTitle: string;
    interests: string[];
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
  focus: {
    label: string;
    title: string;
    titleHighlight: string;
    description: string;
    areas: {
      devops: { title: string; description: string };
      ai: { title: string; description: string };
      backend: { title: string; description: string };
      linux: { title: string; description: string };
      cloud: { title: string; description: string };
      automation: { title: string; description: string };
      openSource: { title: string; description: string };
    };
    toolkitTitle: string;
    toolkit: {
      python: string;
      typescript: string;
      javascript: string;
      nextjs: string;
      django: string;
      docker: string;
      linux: string;
      git: string;
      github: string;
      vscode: string;
      ollama: string;
      chatgpt: string;
      gemini: string;
      aws: string;
      terraform: string;
      kubernetes: string;
    };
  };
  ai: {
    label: string;
    title: string;
    titleHighlight: string;
    description: string;
    tools: {
      chatgpt: { name: string; description: string };
      gemini: { name: string; description: string };
      ollama: { name: string; description: string };
      localLlms: { name: string; description: string };
      aiCoding: { name: string; description: string };
    };
    usageTitle: string;
    usage: string[];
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
    goalsTitle: string;
    goals: {
      shortTerm: { title: string; description: string };
      oneYear: { title: string; description: string };
      threeYears: { title: string; description: string };
      fiveYears: { title: string; description: string };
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
      "I build reliable infrastructure, automation systems, and AI-powered tools. Passionate about Linux, Docker, and making technology work smarter.",
    cta1: "Explore My Work",
    cta2: "Let's Connect",
  },
  terminal: {
    title: "Terminal",
    prompt: "saman@smg:~$",
    placeholder: "Type a command...",
  },
  about: {
    label: "About Me",
    title: "Building reliable systems,",
    titleHighlight: "one line at a time",
    description:
      "I'm Saman — a developer who fell in love with how things work under the hood. My journey started with curiosity about servers and operating systems, and it grew into a passion for DevOps, AI, and building infrastructure that just works. I believe great engineering is invisible — when everything runs smoothly, nobody notices, and that's the goal.",
    interestsTitle: "What I'm Interested In",
    interests: [
      "DevOps Engineering",
      "Artificial Intelligence",
      "Linux Systems",
      "Cloud Infrastructure",
      "Automation",
      "Open Source",
      "Backend Development",
      "System Design",
    ],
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
  focus: {
    label: "Focus Areas",
    title: "What I'm",
    titleHighlight: "Focused On",
    description:
      "Currently investing my time and energy into these areas. Each one represents a commitment to growth and building something meaningful.",
    areas: {
      devops: {
        title: "DevOps Engineering",
        description: "CI/CD pipelines, container orchestration, and infrastructure as code.",
      },
      ai: {
        title: "Artificial Intelligence",
        description: "Building AI-powered tools and integrating LLMs into real workflows.",
      },
      backend: {
        title: "Backend Development",
        description: "Scalable APIs, database design, and server-side architecture.",
      },
      linux: {
        title: "Linux Systems",
        description: "Deep diving into system administration, networking, and security.",
      },
      cloud: {
        title: "Cloud Infrastructure",
        description: "AWS, virtualization, and cloud-native architecture patterns.",
      },
      automation: {
        title: "Automation",
        description: "Making repetitive tasks disappear with scripts and tools.",
      },
      openSource: {
        title: "Open Source",
        description: "Contributing to the community that gave me so much.",
      },
    },
    toolkitTitle: "Daily Toolkit",
    toolkit: {
      python: "Python",
      typescript: "TypeScript",
      javascript: "JavaScript",
      nextjs: "Next.js",
      django: "Django",
      docker: "Docker",
      linux: "Linux",
      git: "Git",
      github: "GitHub",
      vscode: "VS Code",
      ollama: "Ollama",
      chatgpt: "ChatGPT",
      gemini: "Gemini",
      aws: "AWS",
      terraform: "Terraform",
      kubernetes: "Kubernetes",
    },
  },
  ai: {
    label: "AI Development",
    title: "Building with",
    titleHighlight: "Artificial Intelligence",
    description:
      "AI isn't just a buzzword for me — it's a daily tool. I use AI to write better code, solve complex problems, and build smarter systems. Here's how I integrate AI into my workflow.",
    tools: {
      chatgpt: {
        name: "ChatGPT",
        description: "Brainstorming, code review, debugging, and learning new concepts.",
      },
      gemini: {
        name: "Gemini",
        description: "Research, analysis, and exploring different perspectives on problems.",
      },
      ollama: {
        name: "Ollama",
        description: "Running local LLMs for private, fast, and offline AI assistance.",
      },
      localLlms: {
        name: "Local LLMs",
        description: "Experimenting with open-source models for specific use cases.",
      },
      aiCoding: {
        name: "AI Coding Tools",
        description: "AI-powered code completion and development acceleration.",
      },
    },
    usageTitle: "How I Use AI",
    usage: [
      "Code generation and refactoring",
      "Debugging complex issues",
      "Learning new technologies faster",
      "Brainstorming architecture decisions",
      "Writing documentation and tests",
    ],
  },
  projects: {
    label: "Projects",
    title: "Featured",
    titleHighlight: "Projects",
    description:
      "Real projects that solve real problems. Each project is built with purpose — to learn, to automate, or to make something work better.",
    github: "Source",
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
    goalsTitle: "Where I'm Heading",
    goals: {
      shortTerm: {
        title: "Short Term",
        description: "Master DevOps fundamentals and improve CI/CD workflows.",
      },
      oneYear: {
        title: "One Year",
        description: "Confidently work with Kubernetes and cloud infrastructure.",
      },
      threeYears: {
        title: "Three Years",
        description: "Build open source tools and AI-powered software at scale.",
      },
      fiveYears: {
        title: "Five Years",
        description: "Professional DevOps & AI Engineer — building systems that matter.",
      },
    },
  },
  contact: {
    label: "Contact",
    title: "Let's build",
    titleHighlight: "something great",
    description:
      "Whether you have a project idea, want to collaborate, or just want to say hi — I'd love to hear from you.",
    email: "Or reach out directly at",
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
      "زیرساخت قابل اعتماد، سیستم‌های اتوماسیون و ابزارهای مبتنی بر هوش مصنوعی می‌سازم. علاقه‌مند به لینوکس، داکر و هوشمندتر کردن تکنولوژی.",
    cta1: "مشاهده کارهای من",
    cta2: "بیایید در ارتباط باشیم",
  },
  terminal: {
    title: "ترمینال",
    prompt: "saman@smg:~$",
    placeholder: "دستوری تایپ کنید...",
  },
  about: {
    label: "درباره من",
    title: "ساختن سیستم‌های قابل اعتماد،",
    titleHighlight: "خط به خط",
    description:
      "من سامان هستم — توسعه‌دهنده‌ای که عاشق نحوه کار زیرساخت‌ها شدم. سفر من با کنجکاوی درباره سرورها و سیستم‌عامل‌ها شروع شد و به علاقه‌ای به DevOps، هوش مصنوعی و ساخت زیرساختی که واقعاً کار کند تبدیل شد. باور دارم مهندسی عالی نامرئی است — وقتی همه چیز روان اجرا می‌شود، کسی متوجه نمی‌شود، و دقیقاً همین هدف است.",
    interestsTitle: "علایق من",
    interests: [
      "مهندسی DevOps",
      "هوش مصنوعی",
      "سیستم‌های لینوکس",
      "زیرساخت ابری",
      "اتوماسیون",
      " سورس باز",
      "توسعه بک‌اند",
      "طراحی سیستم",
    ],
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
  focus: {
    label: "حوزه‌های تمرکز",
    title: "در حال",
    titleHighlight: "تمرکز روی",
    description:
      "در حال حاضر زمان و انرژی خود را روی این حوزه‌ها سرمایه‌گذاری می‌کنم. هر کدام نشان‌دهنده تعهد به رشد و ساختن چیزهای ارزشمند هستند.",
    areas: {
      devops: {
        title: "مهندسی DevOps",
        description: "پایپ‌لاین‌های CI/CD، اورکستریشن کانتینر و زیرس艟 به عنوان کد.",
      },
      ai: {
        title: "هوش مصنوعی",
        description: "ساخت ابزارهای مبتنی بر AI و یکپارچه‌سازی LLM در گردش کار واقعی.",
      },
      backend: {
        title: "توسعه بک‌اند",
        description: "API‌های مقیاس‌پذیر، طراحی پایگاه داده و معماری سمت سرور.",
      },
      linux: {
        title: "سیستم‌های لینوکس",
        description: "عمیق شدن در مدیریت سیستم، شبکه و امنیت.",
      },
      cloud: {
        title: "زیرساخت ابری",
        description: "AWS، مجازی‌سازی و الگوهای معماری کلود‌نتیو.",
      },
      automation: {
        title: "اتوماسیون",
        description: "ناپدید کردن وظایف تکراری با اسکریپت‌ها و ابزارها.",
      },
      openSource: {
        title: "سورس باز",
        description: "مشارکت در جامعه‌ای که چیزهای زیادی به من داد.",
      },
    },
    toolkitTitle: "ابزارهای روزانه",
    toolkit: {
      python: "پایتون",
      typescript: "تایپ‌اسکریپت",
      javascript: "جواوااسکریپت",
      nextjs: "Next.js",
      django: "جنگو",
      docker: "داکر",
      linux: "لینوکس",
      git: "Git",
      github: "GitHub",
      vscode: "VS Code",
      ollama: "Ollama",
      chatgpt: "ChatGPT",
      gemini: "Gemini",
      aws: "AWS",
      terraform: "Terraform",
      kubernetes: "Kubernetes",
    },
  },
  ai: {
    label: "توسعه هوش مصنوعی",
    title: "ساخت با",
    titleHighlight: "هوش مصنوعی",
    description:
      "AI برای من فقط یک کلمه بازاریابی نیست — یک ابزار روزانه است. از AI برای نوشتن کد بهتر، حل مشکلات پیچیده و ساخت سیستم‌های هوشمندتر استفاده می‌کنم. در اینجا نحوه یکپارچه‌سازی AI در گردش کارم را ببینید.",
    tools: {
      chatgpt: {
        name: "ChatGPT",
        description: "ایده‌پردازی، بازبینی کد، دیباگ و یادگیری مفاهیم جدید.",
      },
      gemini: {
        name: "Gemini",
        description: "تحقیق، تحلیل و کاوش دیدگاه‌های مختلف در مشکلات.",
      },
      ollama: {
        name: "Ollama",
        description: "اجرا کردن مدل‌های محلی برای کمک AI خصوصی، سریع و آفلاین.",
      },
      localLlms: {
        name: "مدل‌های محلی",
        description: "آزمایش با مدل‌های متن‌باز برای موارد استفاده خاص.",
      },
      aiCoding: {
        name: "ابزارهای کدنویسی AI",
        description: "تکمیل خودکار کد مبتنی بر AI و شتاب‌بخشی توسعه.",
      },
    },
    usageTitle: "نحوه استفاده من از AI",
    usage: [
      "تولید و بازسازی کد",
      "دیباگ مشکلات پیچیده",
      "یادگیری سریع‌تر تکنولوژی‌های جدید",
      "ایده‌پردازی معماری",
      "نوشتن مستندات و تست‌ها",
    ],
  },
  projects: {
    label: "پروژه‌ها",
    title: "پروژه‌های",
    titleHighlight: "ویژه",
    description:
      "پروژه‌های واقعی که مشکلات واقعی را حل می‌کنند. هر پروژه با هدف ساخته شده — برای یادگیری، اتوماسیون، یا بهتر کردن چیزی.",
    github: "سورس",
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
    goalsTitle: "جهت حرکت من",
    goals: {
      shortTerm: {
        title: "کوتاه مدت",
        description: "تسلط بر مبانی DevOps و بهبود گردش کار CI/CD.",
      },
      oneYear: {
        title: "یک سال",
        description: "کار مطمئن با Kubernetes و زیرساخت ابری.",
      },
      threeYears: {
        title: "سه سال",
        description: "ساخت ابزارهای سورس باز و نرم‌افزار مبتنی بر AI در مقیاس بزرگ.",
      },
      fiveYears: {
        title: "پنج سال",
        description: "مهندس DevOps و AI حرفه‌ای — ساختن سیستم‌هایی که اهمیت دارند.",
      },
    },
  },
  contact: {
    label: "تماس",
    title: "بیایید با هم",
    titleHighlight: "چیزی عالی بسازیم",
    description:
      "چه ایده پروژه‌ای داشته باشید، چه بخواهید همکاری کنید، یا فقط بخواهید سلام کنید — خوشحال می‌شوم از شما بشنوم.",
    email: "یا مستقیماً تماس بگیرید",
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
