# UI Rules - SMG

## Core Principles

1. **Every pixel must have a reason.**
2. **Every animation must improve usability.**
3. **Every component must be reusable.**
4. **Every spacing value must come from the design system.**
5. **Never hardcode random values.**

## Component Rules

- Every component must be reusable
- Every component must be documented
- Never duplicate UI
- Never duplicate logic
- Create a scalable component system
- Use TypeScript interfaces for all props
- Use `forwardRef` for interactive components

## Layout Rules

- Max width: 1440px
- Mobile-first design
- Use semantic HTML elements
- Use `aria-label` on interactive elements
- Use `target="_blank" rel="noopener noreferrer"` on external links

## Spacing Rules

- Section padding: `py-24 md:py-32`
- Card padding: `p-6` to `p-8`
- Element gaps: `gap-4` to `gap-8`
- Never use random padding values

## Animation Rules

- Use Framer Motion for animations
- Always use `viewport={{ once: true }}`
- Use `whileInView` for scroll-triggered animations
- No excessive animation
- No distracting movement
- Cards: `hover: translateY(-8px)` via `hover:-translate-y-2`

## Color Rules

- Dark theme only
- Use CSS variables for colors
- Glassmorphism only on cards and overlays
- Gradient text for emphasis only
- No excessive gradients

## Typography Rules

- Use Geist font family
- Maintain heading hierarchy (h1 → h2 → h3)
- Use `gradient-text` class for emphasis
- Responsive typography (smaller on mobile)

## Accessibility Rules

- Keyboard navigation support
- Proper semantic HTML
- ARIA labels where necessary
- Visible focus states
- Color contrast compliance
- Screen reader friendly

## Responsive Rules

- Mobile-first approach
- Single column on mobile
- Responsive typography
- Mobile navbar (hamburger menu)
- Hidden desktop-only elements with `hidden md:block`
