# Brand Guidelines - SMG

## Brand Name

**SMG** - The official name of the technology brand.

## Brand Personality

- Professional
- Modern
- Premium
- Minimal
- Reliable
- Engineering First
- Technology Driven
- Elegant
- Confident

## Color System

### Primary Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-primary` | `#3B82F6` | Primary actions, links, CTAs |
| `--color-primary-light` | `#60A5FA` | Hover states, emphasis |

### Accent Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-accent` | `#8B5CF6` | Gradients, accents |
| `--color-accent-light` | `#A78BFA` | Hover accent |

### Neutral Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-background` | `#0B0F19` | Page background |
| `--color-surface` | `#111827` | Card/surface background |
| `--color-text` | `#FFFFFF` | Primary text |
| `--color-text-secondary` | `#94A3B8` | Muted text |
| `--color-border` | `#1E293B` | Borders |
| `--color-border-light` | `#334155` | Light borders |

### Gradient

```css
linear-gradient(135deg, #3B82F6, #8B5CF6)
```

Used for: Gradient text, accent elements, CTAs.

## Typography

**Font Family:** `"Geist", "Inter", system-ui, sans-serif`

| Element | Size | Weight | Usage |
|---------|------|--------|-------|
| Hero | 64px | Bold (700) | Hero title |
| H1 | 48px | Bold (700) | Section titles |
| H2 | 36px | Bold (700) | Sub-section titles |
| H3 | 28px | Semibold (600) | Card titles |
| Body | 18px | Normal (400) | Body text |
| Small | 15px | Normal (400) | Secondary text |

## Spacing

- Large whitespace
- Centered layout
- Premium spacing between sections (py-24 md:py-32)
- Consistent padding on cards (p-6 to p-8)

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | 12px | Small elements (badges, buttons) |
| `--radius-md` | 18px | Cards, surfaces |
| `--radius-lg` | 28px | Large containers |

## Visual Effects

### Glassmorphism

```css
.glass {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
}
```

Use on: Cards, navbar, overlays. Not on every element.

### Gradient Text

```css
.gradient-text {
  background: linear-gradient(135deg, #3B82F6, #8B5CF6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

Use on: Key headlines, emphasis. Sparingly.

## Do's and Don'ts

### Do
- Use large whitespace
- Keep layouts clean and minimal
- Use consistent spacing
- Maintain visual hierarchy
- Use glassmorphism on cards
- Use gradient text for emphasis

### Don't
- Overuse gradients
- Overuse animations
- Use excessive colors
- Create cluttered layouts
- Use random spacing values
- Add unnecessary visual elements
