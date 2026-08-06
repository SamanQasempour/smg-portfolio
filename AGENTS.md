# AGENTS.md - SMG Portfolio Project

> **This file is the single source of truth for the SMG Portfolio project.**
> Any AI agent working on this codebase MUST read this file first.

---

## 1. PROJECT IDENTITY

| Field | Value |
|-------|-------|
| **Project Name** | SMG Portfolio |
| **Owner** | Saman Qasempour |
| **Domain** | samansmg.ir |
| **Version** | 1.0.0 |
| **Type** | Personal Brand / Portfolio Website |
| **Status** | Active Development |

### What is this project?

A **premium personal brand platform** for Saman Qasempour. This is NOT a normal portfolio website. It is built like a modern technology product inspired by Vercel, Linear, Stripe, Apple, and GitHub. The website must feel professional, minimal, scalable, and production-ready.

### Brand Identity

SMG represents:
- DevOps Engineering
- Software Development
- Infrastructure
- Automation
- Product Building
- Modern Technology

**Core message:** "A developer building products, not someone showing a resume."

---

## 2. TECH STACK

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 15.x | React framework (App Router) |
| React | 19.x | UI library |
| TypeScript | 5.x | Type safety (strict mode) |
| Tailwind CSS | 4.x | Styling (CSS-first config) |
| Framer Motion | 12.x | Animations |
| Lucide React | latest | Icons |
| Geist | latest | Primary font |
| clsx | 2.x | Conditional classnames |

### Package Manager

- **npm** (primary)
- Lock file: `package-lock.json`

### Scripts

```bash
npm run dev      # Start dev server (http://localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

## 3. DESIGN SYSTEM

### Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-background` | `#0B0F19` | Page background |
| `--color-surface` | `#111827` | Card/surface background |
| `--color-primary` | `#3B82F6` | Primary actions, links |
| `--color-primary-light` | `#60A5FA` | Hover states |
| `--color-accent` | `#8B5CF6` | Accent, gradients |
| `--color-accent-light` | `#A78BFA` | Hover accent |
| `--color-text` | `#FFFFFF` | Primary text |
| `--color-text-secondary` | `#94A3B8` | Muted text |
| `--color-border` | `#1E293B` | Borders |
| `--color-border-light` | `#334155` | Light borders |

### Typography

| Element | Size | Weight |
|---------|------|--------|
| Hero | 64px | Bold (700) |
| H1 | 48px | Bold (700) |
| H2 | 36px | Bold (700) |
| H3 | 28px | Semibold (600) |
| Body | 18px | Normal (400) |
| Small | 15px | Normal (400) |

**Font Family:** `"Geist", "Inter", system-ui, sans-serif`

### Border Radius

| Token | Value |
|-------|-------|
| `--radius-sm` | 12px |
| `--radius-md` | 18px |
| `--radius-lg` | 28px |

### Layout

- **Max width:** 1440px
- **Grid:** 12 columns
- **Breakpoint xs:** 475px
- **Spacing:** Large whitespace, centered layout, premium spacing

### Glassmorphism Classes

```css
.glass {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.glass-strong {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(30px);
  border: 1px solid rgba(255, 255, 255, 0.12);
}
```

### Gradient Text

```css
.gradient-text {
  background: linear-gradient(135deg, #3B82F6, #8B5CF6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

### Design Principles

- Dark theme only
- Glassmorphism on cards and navbar
- Subtle gradient accents (blue to purple)
- Large whitespace
- Premium feel
- No excessive animations
- No distracting movement
- Cards: hover translateY(-8px)

---

## 4. FOLDER STRUCTURE

```
smg-portfolio/
├── app/
│   ├── layout.tsx          # Root layout, fonts, metadata
│   ├── page.tsx            # Main page (assembles all sections)
│   ├── globals.css         # Tailwind import, theme tokens, glass classes
│   ├── robots.txt          # SEO: robots
│   └── sitemap.ts          # SEO: sitemap generator
│
├── components/
│   ├── ui/                 # Reusable UI primitives
│   │   ├── Button.tsx      # Button with 3 variants (primary/secondary/ghost)
│   │   ├── GlassCard.tsx   # Glassmorphism card wrapper
│   │   ├── Badge.tsx       # Tech tag badge
│   │   └── Container.tsx   # Max-width responsive container
│   │
│   ├── sections/           # Page sections (each is a full section)
│   │   ├── Navbar.tsx      # Fixed glass navbar with mobile menu
│   │   ├── Hero.tsx        # Hero section with split layout
│   │   ├── About.tsx       # About section with 4 highlight cards
│   │   ├── FeaturedProject.tsx  # Featured project showcase (NexusOps)
│   │   ├── TechStack.tsx   # Tech stack categories grid
│   │   ├── Projects.tsx    # Projects grid (non-featured)
│   │   ├── Journey.tsx     # Timeline journey
│   │   ├── Contact.tsx     # Social links contact section
│   │   └── Footer.tsx      # Footer with links
│   │
│   └── icons/              # Custom icon components (if needed)
│       └── TechIcons.tsx
│
├── data/
│   ├── projects.ts         # Project data (typed with Project interface)
│   ├── stack.ts            # Tech stack categories
│   └── journey.ts          # Journey timeline data
│
├── lib/
│   ├── constants.ts        # SITE_CONFIG, NAV_LINKS, COLORS
│   └── utils.ts            # cn() utility (clsx wrapper)
│
├── public/
│   └── images/             # Project images (placeholder)
│
├── package.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
├── eslint.config.mjs
└── AGENTS.md               # THIS FILE
```

### Import Aliases

```typescript
// Always use @/ for imports
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG } from "@/lib/constants";
import { projects } from "@/data/projects";
```

---

## 5. COMPONENT DOCUMENTATION

### UI Components

#### `<Button />`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `"primary" \| "secondary" \| "ghost"` | `"primary"` | Visual style |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Button size |
| `children` | `ReactNode` | - | Button content |
| All HTML button props | - | - | Spread onto `<button>` |

**Variants:**
- `primary`: Blue gradient bg, white text, glow shadow
- `secondary`: Glass background, white text
- `ghost`: Transparent, text-secondary, hover bg-white/5

#### `<GlassCard />`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `hover` | `boolean` | `true` | Enable hover effect (translateY + bg) |
| `padding` | `"sm" \| "md" \| "lg"` | `"md"` | Internal padding |
| `children` | `ReactNode` | - | Card content |

**Behavior:** Adds `.glass` class + rounded corners + hover animation.

#### `<Badge />`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `"default" \| "primary" \| "accent"` | `"default"` | Color variant |
| `children` | `ReactNode` | - | Badge text |

#### `<Container />`

Standard max-width wrapper (1440px) with responsive padding.

---

### Section Components

All section components follow this pattern:

```typescript
"use client"; // Required for Framer Motion

import { motion } from "framer-motion";

// Uses whileInView for scroll-triggered animations
// Uses Container for layout
// Uses GlassCard, Badge, Button for UI elements
```

#### `<Navbar />`

- **Fixed** position (top-0, z-50)
- **Glass effect** on scroll (scrollY > 20)
- **Mobile menu** with AnimatePresence
- **Links:** Home, Projects, Stack, Journey, Contact
- **CTA Button:** "Let's Connect" → #contact
- Uses `useState` for mobile menu toggle
- Uses `useEffect` for scroll detection

#### `<Hero />`

- **Split layout:** Text left, visual right (desktop)
- **Available badge** with green pulse dot
- **Title:** "Building Reliable Systems and Digital Products."
- **Description:** Saman intro
- **CTAs:** "View Projects" → #projects, "Contact Me" → #contact
- **Stats:** 5+ Projects, 3+ Years, 10+ Technologies
- **Visual:** Tech stack grid with glass cards
- **Background:** Gradient blobs + grid pattern

#### `<About />`

- **Title:** "Engineering the Future of Infrastructure"
- **4 highlight cards:** System Architecture, DevOps Automation, CI/CD Pipelines, Performance
- Each card has an icon, title, description

#### `<FeaturedProject />`

- **Featured project:** NexusOps
- **Split layout:** Visual left, details right
- **Shows:** Description, Architecture, Tags, GitHub/Demo links
- **Badge:** "Featured Project"

#### `<TechStack />`

- **3 categories:** DevOps, Development, AI & Automation
- Each category shows relevant skills as clickable badges

#### `<Projects />`

- **Grid of non-featured projects** (4 cards)
- Each card: Image placeholder, title, description, tags, links

#### `<Journey />`

- **Timeline layout** with alternating left/right
- **3 milestones:** 2024, 2025, 2026
- Gradient line connector + dots

#### `<Contact />`

- **Title:** "Ready to build something?"
- **Subtitle:** "Let's connect."
- **Social links:** GitHub, LinkedIn, Instagram
- **Email:** hello@samanmg.ir

#### `<Footer />`

- Logo + copyright
- Navigation links
- Tech stack mention

---

## 6. DATA LAYER

### `data/projects.ts`

```typescript
interface Project {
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
```

**Projects:**
1. `nexusops` - Featured, has architecture, demo link
2. `smart-shift-scheduler` - AI scheduling
3. `telegram-devops-bot` - Telegram automation
4. `infra-automation` - Terraform/Ansible
5. `server-monitoring` - Monitoring dashboards

### `data/stack.ts`

```typescript
interface StackCategory {
  name: string;
  icon: string; // Lucide icon name
  skills: string[];
}
```

### `data/journey.ts`

```typescript
interface JourneyItem {
  year: string;
  title: string;
  description: string;
}
```

### `lib/constants.ts`

```typescript
SITE_CONFIG  // Site metadata, URLs, social links
NAV_LINKS    // Navbar navigation items
COLORS       // Color constants (matches CSS variables)
```

### `lib/utils.ts`

```typescript
cn(...inputs: ClassValue[])  // clsx wrapper for conditional classes
```

---

## 7. ANIMATION SYSTEM

**Library:** Framer Motion

### Allowed Animations
- Fade (opacity)
- Slide (translateX/Y)
- Scale
- Blur
- Hover effects

### Scroll Animations Pattern

```typescript
<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-100px" }}
  transition={{ duration: 0.6 }}
>
```

### Card Hover Pattern

```typescript
// In GlassCard.tsx
hover && "hover:bg-white/8 hover:border-white/12 hover:-translate-y-2"
```

### Rules
- **No excessive animation**
- **No distracting movement**
- Cards: `hover: translateY(-8px)` via `hover:-translate-y-2`
- `viewport={{ once: true }}` to avoid re-triggering

---

## 8. RESPONSIVE DESIGN

### Breakpoints

| Name | Value | Usage |
|------|-------|-------|
| xs | 475px | Small phones |
| sm | 640px | Large phones |
| md | 768px | Tablets |
| lg | 1024px | Small laptops |
| xl | 1280px | Desktops |
| 2xl | 1536px | Large screens |

### Mobile Strategy

- **Mobile-first** approach
- Single column layout on mobile
- Responsive typography (smaller on mobile)
- Mobile navbar (hamburger menu)
- Optimized images
- Hidden desktop-only elements with `hidden md:block`

### Responsive Grid Examples

```tsx
// Hero: 1 col mobile, 2 col desktop
<div className="grid lg:grid-cols-2 gap-12">

// Projects: 1 col mobile, 2 col desktop
<div className="grid sm:grid-cols-2 gap-6">

// Tech Stack: 1 col mobile, 3 col desktop
<div className="grid md:grid-cols-3 gap-8">

// About: 1 col mobile, 2 col sm, 4 col lg
<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
```

---

## 9. SEO IMPLEMENTATION

### Metadata (`app/layout.tsx`)

- Title, description, keywords
- OpenGraph (type: website, locale: en_US)
- Twitter Cards (summary_large_image)
- Robots (index, follow)
- Authors, creator

### Files

- `app/robots.txt` - Allow all, sitemap URL
- `app/sitemap.ts` - Dynamic sitemap generation

### Semantic HTML

- `<header>` for navbar
- `<main>` for content
- `<footer>` for footer
- `<section>` for each section
- `<nav>` for navigation
- Proper heading hierarchy (h1 → h2 → h3)
- `aria-label` on interactive elements

---

## 10. PERFORMANCE TARGETS

- [ ] Fast loading (< 3s on 3G)
- [ ] Optimized images (AVIF/WebP via next/image)
- [ ] Lazy loading for below-fold content
- [ ] Clean bundle (no unused code)
- [ ] High Lighthouse score (> 90)
- [ ] Static generation (SSG) for all pages
- [ ] Minimal JavaScript bundle

---

## 11. DEVELOPMENT RULES

1. **TypeScript strict mode** - Always
2. **Reusable components** - Never duplicate UI
3. **Clean code** - No magic numbers, clear naming
4. **No duplicated logic** - Extract to utils
5. **Production quality** - Every commit matters
6. **Mobile first** - Design for mobile, enhance for desktop
7. **Component composition** - Small, focused components
8. **Data in `/data`** - Keep content separate from components
9. **Constants in `/lib`** - Centralized configuration
10. **Use `@/` imports** - Never relative imports for components

---

## 12. HOW TO ADD NEW FEATURES

### Adding a New Section

1. Create `components/sections/NewSection.tsx`
2. Add `"use client"` if using animations
3. Import and add to `app/page.tsx`
4. Add to `NAV_LINKS` in `lib/constants.ts` if needed

### Adding a New Project

1. Add entry to `data/projects.ts`
2. Follow existing `Project` interface
3. Set `featured: true` for featured projects (max 1)

### Adding a New Tech Stack Category

1. Add entry to `data/stack.ts`
2. Use existing Lucide icon names

### Modifying Colors

1. Update `app/globals.css` `@theme` section
2. Update `lib/constants.ts` `COLORS` object
3. Both must stay in sync

---

## 13. COMMON PITFALLS

- **DO NOT** use `className` with template literals for dynamic Tailwind classes that need to be purged
- **DO NOT** forget `"use client"` on components using `useState`, `useEffect`, or `framer-motion`
- **DO NOT** use relative imports (`../`) for components - always use `@/`
- **DO NOT** add inline styles when Tailwind classes exist
- **DO NOT** use `any` type - always type properly
- **DO NOT** forget to add `viewport={{ once: true }}` on scroll animations
- **ALWAYS** use semantic HTML elements
- **ALWAYS** add `aria-label` on icon-only buttons
- **ALWAYS** use `target="_blank" rel="noopener noreferrer"` on external links

---

## 14. BUILD & DEPLOY

### Local Development

```bash
cd smg-portfolio
npm install
npm run dev
# Open http://localhost:3000
```

### Production Build

```bash
npm run build
npm run start
```

### Deployment Target

- **Domain:** samansmg.ir
- **SSL:** Required
- **CDN:** Recommended (Vercel/Cloudflare)

---

## 15. FILE MAP

| File | Lines | Purpose |
|------|-------|---------|
| `app/layout.tsx` | 77 | Root layout, fonts, SEO metadata |
| `app/page.tsx` | 27 | Main page, assembles sections |
| `app/globals.css` | 116 | Design system, glass classes, animations |
| `app/robots.txt` | 3 | SEO robots |
| `app/sitemap.ts` | 12 | SEO sitemap |
| `components/ui/Button.tsx` | 65 | Button component |
| `components/ui/GlassCard.tsx` | 42 | Glass card component |
| `components/ui/Badge.tsx` | 32 | Badge component |
| `components/ui/Container.tsx` | 18 | Container component |
| `components/sections/Navbar.tsx` | 108 | Navigation bar |
| `components/sections/Hero.tsx` | 127 | Hero section |
| `components/sections/About.tsx` | 82 | About section |
| `components/sections/FeaturedProject.tsx` | 102 | Featured project |
| `components/sections/TechStack.tsx` | 73 | Tech stack section |
| `components/sections/Projects.tsx` | 93 | Projects grid |
| `components/sections/Journey.tsx` | 75 | Journey timeline |
| `components/sections/Contact.tsx` | 84 | Contact section |
| `components/sections/Footer.tsx` | 42 | Footer |
| `data/projects.ts` | 74 | Project data |
| `data/stack.ts` | 21 | Stack data |
| `data/journey.ts` | 22 | Journey data |
| `lib/constants.ts` | 35 | Site constants |
| `lib/utils.ts` | 6 | Utility functions |
| `package.json` | 30 | Dependencies |
| `tsconfig.json` | 28 | TypeScript config |
| `next.config.ts` | 10 | Next.js config |
| `postcss.config.mjs` | 8 | PostCSS config |

---

## 16. VERSION HISTORY

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-08-05 | Initial release: All sections, design system, animations |

---

**Last updated:** 2026-08-05
**Maintainer:** Saman Qasempour
