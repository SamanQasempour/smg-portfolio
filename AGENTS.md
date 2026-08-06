# AGENTS.md - SMG

> **This file is the single source of truth for the SMG project.**
> Any AI agent working on this codebase MUST read this file first.

---

## 1. PROJECT IDENTITY

| Field | Value |
|-------|-------|
| **Brand Name** | SMG |
| **Owner** | Saman Qasempour |
| **Domain** | samansmg.ir |
| **Type** | Technology Brand Website |
| **Status** | Active Development |

### What is this project?

A **premium technology brand website** for SMG. This is NOT a portfolio. It is the official website of a technology brand built like Vercel, Linear, Stripe, and Apple. The website must feel professional, minimal, scalable, and production-ready.

### Brand Identity

SMG represents:
- Technology Products
- DevOps Engineering
- Infrastructure & Automation
- Software Development
- Open Source

**Core message:** "Building reliable systems and digital products."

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

### Scripts

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

## 3. FOLDER STRUCTURE

```
smg-portfolio/
├── .ai/                    # AI documentation
│   ├── SYSTEM_PROMPT.md
│   ├── PROJECT_VISION.md
│   ├── BRAND_GUIDELINES.md
│   ├── DESIGN_SYSTEM.md
│   ├── UI_RULES.md
│   ├── CONTENT_GUIDELINES.md
│   ├── CODING_STANDARDS.md
│   ├── ROADMAP.md
│   └── TASKS.md
│
├── app/
│   ├── layout.tsx          # Root layout, fonts, metadata, JSON-LD
│   ├── page.tsx            # Main page (assembles all sections)
│   ├── globals.css         # Tailwind, design tokens, accessibility
│   ├── robots.txt          # SEO: robots
│   └── sitemap.ts          # SEO: sitemap generator
│
├── components/
│   ├── ui/                 # Reusable UI primitives
│   │   ├── Button.tsx
│   │   ├── GlassCard.tsx
│   │   ├── Badge.tsx
│   │   └── Container.tsx
│   │
│   └── sections/           # Page sections
│       ├── Navbar.tsx      # Fixed glass navbar
│       ├── Hero.tsx        # Brand-focused hero
│       ├── FeaturedProject.tsx  # Featured product showcase
│       ├── Projects.tsx    # Products grid
│       ├── TechStack.tsx   # Tech stack categories
│       ├── About.tsx       # About Us (mission/values)
│       ├── Contact.tsx     # Social links contact
│       └── Footer.tsx      # Footer
│
├── data/
│   ├── projects.ts         # Products data (Product interface)
│   └── stack.ts            # Tech stack categories
│
├── lib/
│   ├── constants.ts        # SITE_CONFIG, NAV_LINKS, ABOUT, COLORS
│   └── utils.ts            # cn() utility
│
└── public/
    └── images/             # Product images (placeholder)
```

---

## 4. NAVIGATION STRUCTURE

```
Home → Products → Stack → About → Contact
```

---

## 5. KEY FILES

| File | Purpose |
|------|---------|
| `lib/constants.ts` | SITE_CONFIG, NAV_LINKS, ABOUT, COLORS |
| `data/projects.ts` | Products data with Product interface |
| `app/layout.tsx` | Root layout with JSON-LD structured data |
| `app/globals.css` | Design system, glass classes, accessibility |

---

## 6. DEVELOPMENT RULES

1. **TypeScript strict mode** - Always
2. **Reusable components** - Never duplicate UI
3. **Clean code** - No magic numbers, clear naming
4. **No duplicated logic** - Extract to utils
5. **Production quality** - Every commit matters
6. **Mobile first** - Design for mobile, enhance for desktop
7. **Use `@/` imports** - Never relative imports for components
8. **Add `aria-label`** on all interactive elements
9. **Use semantic HTML** elements
10. **Use `viewport={{ once: true }}`** on scroll animations

---

## 7. HOW TO ADD NEW FEATURES

### Adding a New Section

1. Create `components/sections/NewSection.tsx`
2. Add `"use client"` if using animations
3. Import and add to `app/page.tsx`
4. Add to `NAV_LINKS` in `lib/constants.ts` if needed

### Adding a New Product

1. Add entry to `data/projects.ts`
2. Follow existing `Product` interface
3. Set `featured: true` for featured products (max 1)

---

**Last updated:** 2026-08-06
**Maintainer:** Saman Qasempour
