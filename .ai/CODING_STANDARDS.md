# Coding Standards - SMG

## TypeScript

- **Always** use TypeScript strict mode
- **Never** use `any` type
- Always type function parameters and return values
- Use interfaces for object shapes
- Use `as const` for immutable data
- Use `readonly` for arrays that shouldn't change

## React

- Use functional components only
- Use hooks for state and effects
- Use `forwardRef` for components that need ref forwarding
- Use `"use client"` directive for client components
- Use proper component composition
- Never duplicate logic - extract to utils or hooks

## File Structure

```
components/
  ui/          # Reusable UI primitives
  sections/    # Page sections
  icons/       # Custom icon components
data/          # Static data
lib/           # Utilities and constants
app/           # Next.js App Router pages
```

## Import Rules

- Always use `@/` aliases
- Never use relative imports for components
- Group imports: React → Next → Framer Motion → Lucide → Internal

```tsx
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG } from "@/lib/constants";
```

## Component Pattern

```tsx
"use client";

import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface ComponentProps extends HTMLAttributes<HTMLDivElement> {
  // Props with defaults
}

const Component = forwardRef<HTMLDivElement, ComponentProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("base classes", className)} {...props}>
        {children}
      </div>
    );
  }
);

Component.displayName = "Component";

export { Component };
export type { ComponentProps };
```

## CSS Rules

- Use Tailwind CSS classes
- Use CSS variables for design tokens
- Never use inline styles when Tailwind classes exist
- Use `cn()` utility for conditional classes
- Use `glass` and `glass-strong` classes for glassmorphism
- Use `gradient-text` class for gradient text

## Animation Rules

- Use Framer Motion for animations
- Always use `viewport={{ once: true }}`
- Use `whileInView` for scroll animations
- Keep animations subtle and purposeful
- No excessive animation

## Naming Conventions

- Components: PascalCase (`GlassCard.tsx`)
- Utils: camelCase (`utils.ts`)
- Constants: UPPER_SNAKE_CASE (`SITE_CONFIG`)
- Files: PascalCase for components, camelCase for others

## Code Quality

- Production ready
- Clean architecture
- Readable
- Maintainable
- Scalable
- Modular
- No technical debt
- No temporary solutions
- No placeholder architecture

## Git

- Meaningful commit messages
- One logical change per commit
- Never commit secrets or keys
- Review before committing

## Performance

- Optimize images (AVIF/WebP)
- Lazy load below-fold content
- Avoid unnecessary JavaScript
- Use React.memo where appropriate
- Minimize re-renders
