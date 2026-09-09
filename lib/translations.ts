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
    welcome: string;
    helpHint: string;
    commandNotFound: string;
    commands: Record<string, string[]>;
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
    items: Record<string, string>;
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
    statuses: {
      live: string;
      inDevelopment: string;
      planned: string;
    };
    titles: Record<string, string>;
    descriptions: Record<string, string>;
  };
  infrastructure: {
    label: string;
    title: string;
    titleHighlight: string;
    description: string;
    items: string[];
    liveMap: string;
    hoverNode: string;
    operational: string;
    services: string;
    uptime: string;
    edgeSynced: string;
    nodes: string[];
  };
  journey: {
    label: string;
    title: string;
    titleHighlight: string;
    description: string;
    current: string;
    now: string;
    timeline: Array<{ year: string; title: string; description: string }>;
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
    welcome: "Welcome to SMG Terminal",
    helpHint: 'Type "help" for available commands.',
    commandNotFound: 'command not found: {command}. Type "help" for available commands.',
    commands: {
      whoami: ["Saman Qasempour", "Role: DevOps Engineer & AI Developer", "Stack: Linux, Docker, Python, AI, Cloud", "Status: Building systems"],
      ls: ["projects/", "docker/", "linux/", "ai/", "cloud/"],
      status: ["All systems operational ✓", "Uptime: 99.9%", "Active projects: 3", "Last deploy: today"],
      help: ["Available commands:", "  whoami   - About me", "  ls       - List directories", "  status   - System status", "  skills   - Show tech stack", "  help     - Show this help"],
      skills: ["Linux, Docker, Kubernetes", "Python, TypeScript, Bash", "AWS, Terraform, Ansible", "Prometheus, Grafana", "AI: Ollama, Local LLMs"],
    },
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
    items: {},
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
    statuses: {
      live: "Live",
      inDevelopment: "In Development",
      planned: "Planned",
    },
    titles: {},
    descriptions: {},
  },
  infrastructure: {
    label: "Infrastructure Lab",
    title: "SMG",
    titleHighlight: "Infrastructure Lab",
    description:
      "A personal lab environment for experimenting with servers, containers, orchestration, monitoring, and local AI models.",
    items: ["Linux Servers", "Docker Environment", "Kubernetes", "Monitoring Stack", "Local AI Models", "Automation"],
    liveMap: "SMG / LIVE MAP",
    hoverNode: "Hover a node to inspect",
    operational: "Operational",
    services: "services",
    uptime: "uptime",
    edgeSynced: "Edge synced",
    nodes: ["Linux Core", "Docker Runtime", "Kubernetes", "Observability", "Local AI"],
  },
  journey: {
    label: "Journey",
    title: "My",
    titleHighlight: "Journey",
    description:
      "A timeline of growth, learning, and building — from first lines of code to engineering scalable infrastructure.",
    current: "Building products & improving engineering skills",
    now: "Now",
    timeline: [
      { year: "2024", title: "Started Programming Journey", description: "Began exploring programming, web development, and modern frameworks." },
      { year: "2025", title: "Linux & Server Exploration", description: "Dived deep into Linux systems, server management, networking, and Docker containerization." },
      { year: "2026", title: "DevOps & AI Development", description: "Building infrastructure automation, CI/CD pipelines, and AI-powered applications." },
    ],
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
    badge: "مهندس دواپس و توسعه‌دهنده هوش مصنوعی",
    name: "Saman Qasempour",
    role: "مهندس دواپس و توسعه‌دهنده هوش مصنوعی",
    description:
      "من زیرساخت‌های قابل‌اعتماد، سیستم‌های اتوماسیون و ابزارهای مبتنی بر هوش مصنوعی می‌سازم. به لینوکس، داکر و تبدیل فناوری به راهکارهایی هوشمندتر علاقه‌مندم.",
    cta1: "مشاهده پروژه‌ها",
    cta2: "در تماس باشیم",
  },
  terminal: {
    title: "ترمینال",
    prompt: "saman@smg:~$",
    placeholder: "دستوری تایپ کنید...",
    welcome: "به ترمینال SMG خوش آمدید",
    helpHint: "برای دیدن دستورات، help را وارد کنید.",
    commandNotFound: "دستور {command} پیدا نشد. برای دیدن دستورات help را وارد کنید.",
    commands: {
      whoami: ["Saman Qasempour", "نقش: مهندس DevOps و توسعه‌دهنده AI", "فناوری‌ها: Linux، Docker، Python، AI و Cloud", "وضعیت: در حال ساخت سیستم‌ها"],
      ls: ["projects/", "docker/", "linux/", "ai/", "cloud/"],
      status: ["همه سیستم‌ها عملیاتی هستند ✓", "آپ‌تایم: ۹۹.۹٪", "پروژه‌های فعال: ۳", "آخرین استقرار: امروز"],
      help: ["دستورات موجود:", "  whoami   - درباره من", "  ls       - فهرست پوشه‌ها", "  status   - وضعیت سیستم", "  skills   - نمایش فناوری‌ها", "  help     - نمایش راهنما"],
      skills: ["Linux، Docker، Kubernetes", "Python، TypeScript، Bash", "AWS، Terraform، Ansible", "Prometheus، Grafana", "AI: Ollama و Local LLMs"],
    },
  },
  about: {
    label: "درباره من",
    title: "ساخت سیستم‌های قابل‌اعتماد،",
    titleHighlight: "یک خط در هر بار",
    description:
      "من سامان هستم — توسعه‌دهنده‌ای که عاشق درک نحوه کار فناوری در لایه‌های زیرین شده‌ام. مسیر من با کنجکاوی درباره سرورها و سیستم‌عامل‌ها آغاز شد و به علاقه‌ای جدی به دواپس، هوش مصنوعی و ساخت زیرساخت‌هایی تبدیل شد که بدون دردسر کار می‌کنند. من باور دارم مهندسی خوب نامرئی است؛ وقتی همه‌چیز به‌درستی و بدون مشکل اجرا می‌شود، کسی متوجه آن نمی‌شود، و هدف دقیقاً همین است.",
    interestsTitle: "زمینه‌های مورد علاقه من",
    interests: [
      "مهندسی دواپس",
      "هوش مصنوعی",
      "سیستم‌های لینوکس",
      "زیرساخت ابری",
      "اتوماسیون",
      "متن‌باز",
      "توسعه بک‌اند",
      "طراحی سیستم",
    ],
    values: {
      engineering: {
        title: "مهندسی در بالاترین سطح",
        description: "هر سیستم با دقت و توجه ساخته می‌شود.",
      },
      reliability: {
        title: "قابلیت اطمینان",
        description: "سیستم‌هایی که همیشه کار می‌کنند؛ بدون هیچ مصالحه‌ای.",
      },
      innovation: {
        title: "نوآوری",
        description: "عبور از مرزهای ممکن و کشف راهکارهای جدید با فناوری.",
      },
      simplicity: {
        title: "سادگی",
        description: "مشکلات پیچیده، شایسته راهکارهایی ساده و ظریف هستند.",
      },
    },
    stats: {
      projects: "پروژه‌ها",
      technologies: "فناوری",
      experience: "سال تجربه",
      openSource: "پروژه متن‌باز",
    },
  },
  skills: {
    label: "مهارت‌ها",
    title: "فناوری‌هایی که با",
    titleHighlight: "آن‌ها کار می‌کنم",
    description:
      "مجموعه‌ای منتخب از فناوری‌ها و ابزارهایی که برای ساخت سیستم‌های قابل‌اعتماد، مقیاس‌پذیر و برنامه‌های مدرن استفاده می‌کنم.",
    categories: {
      programming: "برنامه‌نویسی",
      backend: "بک‌اند",
      devops: "دواپس",
      cloud: "رایانش ابری",
      monitoring: "مانیتورینگ",
      ai: "هوش مصنوعی",
    },
    items: {
      "AI Programming": "برنامه‌نویسی هوش مصنوعی",
      "Local LLM": "مدل‌های زبانی محلی",
      "AI Coding Tools": "ابزارهای کدنویسی هوش مصنوعی",
      Virtualization: "مجازی‌سازی",
      "Server Management": "مدیریت سرور",
      Monitoring: "مانیتورینگ",
    },
  },
  focus: {
    label: "حوزه‌های تمرکز",
    title: "روی چه چیزهایی",
    titleHighlight: "تمرکز دارم؟",
    description:
      "در حال حاضر زمان و انرژی خود را روی این حوزه‌ها سرمایه‌گذاری می‌کنم. هرکدام از آن‌ها نشان‌دهنده تعهد من به رشد و ساخت چیزی معنادار هستند.",
    areas: {
      devops: {
        title: "مهندسی دواپس",
        description: "ساخت پایپ‌لاین‌های CI/CD، ارکستراسیون کانتینرها و زیرساخت به‌عنوان کد.",
      },
      ai: {
        title: "هوش مصنوعی",
        description: "ساخت ابزارهای مبتنی بر هوش مصنوعی و ادغام مدل‌های زبانی بزرگ در فرایندهای واقعی.",
      },
      backend: {
        title: "توسعه بک‌اند",
        description: "API‌های مقیاس‌پذیر، طراحی پایگاه داده و معماری سمت سرور.",
      },
      linux: {
        title: "سیستم‌های لینوکس",
        description: "بررسی عمیق مدیریت سیستم، شبکه و امنیت.",
      },
      cloud: {
        title: "زیرساخت ابری",
        description: "AWS، مجازی‌سازی و الگوهای معماری Cloud-Native.",
      },
      automation: {
        title: "اتوماسیون",
        description: "تبدیل کارهای تکراری به فرایندهای خودکار با استفاده از اسکریپت‌ها و ابزارها.",
      },
      openSource: {
        title: "متن‌باز",
        description: "مشارکت در جامعه‌ای که چیزهای زیادی به من آموخته است.",
      },
    },
    toolkitTitle: "ابزارهای روزانه",
    toolkit: {
      python: "پایتون",
      typescript: "تایپ‌اسکریپت",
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
    label: "توسعه هوش مصنوعی",
    title: "ساخت ابزارها با",
    titleHighlight: "هوش مصنوعی",
    description:
      "هوش مصنوعی برای من فقط یک کلمه مد روز نیست؛ بلکه یک ابزار روزمره است. از هوش مصنوعی برای نوشتن کد بهتر، حل مسائل پیچیده و ساخت سیستم‌های هوشمندتر استفاده می‌کنم. در ادامه، نحوه ادغام هوش مصنوعی در فرایند کاری من را می‌بینید.",
    tools: {
      chatgpt: {
        name: "ChatGPT",
        description: "ایده‌پردازی، بررسی کد، رفع خطا و یادگیری مفاهیم جدید.",
      },
      gemini: {
        name: "Gemini",
        description: "تحقیق، تحلیل و بررسی دیدگاه‌های مختلف درباره مسائل.",
      },
      ollama: {
        name: "Ollama",
        description: "اجرای مدل‌های زبانی محلی برای دستیار هوش مصنوعی سریع، خصوصی و آفلاین.",
      },
      localLlms: {
        name: "مدل‌های زبانی محلی",
        description: "آزمایش مدل‌های متن‌باز برای کاربردهای خاص.",
      },
      aiCoding: {
        name: "ابزارهای کدنویسی هوش مصنوعی",
        description: "تکمیل کد با کمک هوش مصنوعی و افزایش سرعت توسعه.",
      },
    },
    usageTitle: "نحوه استفاده من از هوش مصنوعی",
    usage: [
      "تولید و بازنویسی کد",
      "رفع خطاهای پیچیده",
      "یادگیری سریع‌تر فناوری‌های جدید",
      "ایده‌پردازی برای تصمیمات معماری",
      "نوشتن مستندات و تست‌ها",
    ],
  },
  projects: {
    label: "پروژه‌ها",
    title: "پروژه‌های",
    titleHighlight: "منتخب",
    description:
      "پروژه‌های واقعی برای حل مشکلات واقعی. هر پروژه با هدف مشخص ساخته شده است؛ برای یادگیری، اتوماسیون یا بهتر کار کردن یک سیستم.",
    github: "سورس کد",
    live: "دمو",
    statuses: {
      live: "فعال",
      inDevelopment: "در حال توسعه",
      planned: "برنامه‌ریزی‌شده",
    },
    titles: {
      "smg-portfolio": "پورتفولیو SMG",
      "infrastructure-lab": "آزمایشگاه زیرساخت",
    },
    descriptions: {
      nexusops: "مرکز کنترل دواپس مبتنی بر هوش مصنوعی — برای مدیریت زیرساخت، سرورها، داکر، لاگ‌ها، مانیتورینگ و اتوماسیون از یک مکان.",
      "smg-portfolio": "وب‌سایت برند شخصی ساخته‌شده با Next.js، TypeScript و Tailwind CSS. دو زبانه، آماده برای RTL، دارای رابط کاربری Glassmorphism و ترمینال تعاملی.",
      "server-bot-reporter": "ربات تلگرام فقط‌خواندنی برای مانیتورینگ سرورهای لینوکس — مشاهده CPU، RAM، فضای دیسک، زمان روشن بودن سیستم و کانتینرهای Docker در یک نگاه.",
      dockerorbit: "راهنمای کاربردی داکر — نصب، پیکربندی و یادگیری کامل کانتینرها. در دسترس به زبان‌های انگلیسی و فارسی.",
      "infrastructure-lab": "آزمایشگاه عملی برای لینوکس، سرورهای Docker، Kubernetes، شبکه، اتوماسیون و آزمایش‌های مانیتورینگ.",
    },
  },
  infrastructure: {
    label: "آزمایشگاه زیرساخت",
    title: "آزمایشگاه",
    titleHighlight: "زیرساخت SMG",
    description:
      "یک محیط آزمایشگاهی شخصی برای تجربه و آزمایش سرورها، کانتینرها، ارکستراسیون، مانیتورینگ و مدل‌های هوش مصنوعی محلی.",
    items: ["سرورهای لینوکس", "محیط Docker", "Kubernetes", "پشته مانیتورینگ", "مدل‌های هوش مصنوعی محلی", "اتوماسیون"],
    liveMap: "SMG / نقشه زنده",
    hoverNode: "برای بررسی جزئیات، نشانگر را روی یک نود قرار دهید.",
    operational: "فعال",
    services: "سرویس",
    uptime: "آپ‌تایم",
    edgeSynced: "همگام‌سازی با Edge",
    nodes: ["هسته لینوکس", "Docker", "Kubernetes", "مانیتورینگ", "هوش مصنوعی محلی"],
  },
  journey: {
    label: "سفر",
    title: "مسیر",
    titleHighlight: "پیشرفت من",
    description:
      "خط زمانی رشد، یادگیری و ساختن — از اولین خطوط کد تا مهندسی زیرساخت‌های مقیاس‌پذیر.",
    current: "ساختن محصولات و بهبود مهارت‌های مهندسی",
    now: "اکنون",
    timeline: [
      { year: "۲۰۲۴", title: "شروع مسیر برنامه‌نویسی", description: "شروع به یادگیری برنامه‌نویسی، توسعه وب و فریم‌ورک‌های مدرن کردم." },
      { year: "۲۰۲۵", title: "آشنایی عمیق‌تر با لینوکس و سرورها", description: "به‌صورت عمیق وارد دنیای سیستم‌های لینوکس، مدیریت سرور، شبکه و کانتینرسازی با Docker شدم." },
      { year: "۲۰۲۶", title: "توسعه دواپس و هوش مصنوعی", description: "در حال ساخت اتوماسیون زیرساخت، پایپ‌لاین‌های CI/CD و برنامه‌های مبتنی بر هوش مصنوعی هستم." },
    ],
    goalsTitle: "مسیر آینده من",
    goals: {
      shortTerm: {
        title: "کوتاه‌مدت",
        description: "تسلط بر مفاهیم پایه دواپس و بهبود فرایندهای CI/CD.",
      },
      oneYear: {
        title: "یک سال آینده",
        description: "رسیدن به تسلط و اعتمادبه‌نفس کافی در Kubernetes و زیرساخت‌های ابری.",
      },
      threeYears: {
        title: "سه سال آینده",
        description: "ساخت ابزارهای متن‌باز و نرم‌افزارهای مبتنی بر هوش مصنوعی در مقیاس بالا.",
      },
      fiveYears: {
        title: "پنج سال آینده",
        description: "تبدیل شدن به یک مهندس حرفه‌ای DevOps و AI — ساخت سیستم‌هایی که اهمیت دارند.",
      },
    },
  },
  contact: {
    label: "تماس",
    title: "بیایید",
    titleHighlight: "چیزی عالی بسازیم",
    description:
      "چه ایده‌ای برای یک پروژه داشته باشید، چه بخواهید همکاری کنیم یا حتی فقط بخواهید سلامی بکنید — خوشحال می‌شوم از شما بشنوم.",
    email: "یا مستقیماً از طریق این ایمیل با من در ارتباط باشید:",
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
