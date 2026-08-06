# Design System - SMG

## Overview

The SMG design system is a comprehensive set of tokens, components, and patterns for building premium digital experiences.

## Design Tokens

### Colors

See [BRAND_GUIDELINES.md](./BRAND_GUIDELINES.md) for full color system.

### Typography

| Token | Value |
|-------|-------|
| Font Family | `"Geist", "Inter", system-ui, sans-serif` |
| Font Smoothing | `-webkit-font-smoothing: antialiased` |

### Spacing Scale

| Token | Value | Usage |
|-------|-------|-------|
| `xs` | 4px | Micro spacing |
| `sm` | 8px | Small spacing |
| `md` | 16px | Default spacing |
| `lg` | 24px | Section padding |
| `xl` | 32px | Large spacing |
| `2xl` | 48px | Section gaps |
| `3xl` | 64px | Hero gaps |

### Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | 12px | Buttons, badges, small cards |
| `--radius-md` | 18px | Cards, surfaces |
| `--radius-lg` | 28px | Large containers, hero |

### Breakpoints

| Name | Value | Usage |
|------|-------|-------|
| `xs` | 475px | Small phones |
| `sm` | 640px | Large phones |
| `md` | 768px | Tablets |
| `lg` | 1024px | Small laptops |
| `xl` | 1280px | Desktops |
| `2xl` | 1536px | Large screens |

## Components

### Button

Three variants: `primary`, `secondary`, `ghost`
Three sizes: `sm`, `md`, `lg`

### GlassCard

Glassmorphism card with optional hover effect.

### Badge

Three variants: `default`, `primary`, `accent`

### Container

Max-width 1440px responsive wrapper.

## Patterns

### Section Pattern

```tsx
<section className="py-24 md:py-32 relative">
  <Container>
    {/* Section content */}
  </Container>
</section>
```

### Card Pattern

```tsx
<GlassCard hover padding="md">
  {/* Card content */}
</GlassCard>
```

### Animation Pattern

```tsx
<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-100px" }}
  transition={{ duration: 0.6 }}
>
```

## Layout

- **Max width:** 1440px
- **Grid:** 12 columns (CSS Grid)
- **Spacing:** Large whitespace, centered layout
- **Mobile-first** approach
