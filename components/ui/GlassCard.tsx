"use client";

import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  padding?: "sm" | "md" | "lg";
}

const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, hover = true, padding = "md", children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "glass rounded-[var(--radius-md)] relative overflow-hidden",
          "transition-all duration-300 ease-out",
          "shadow-[0_8px_32px_0_rgba(0,0,0,0.2),0_2px_8px_0_rgba(0,0,0,0.1)]",
          hover &&
            "hover:bg-white/[0.06] hover:border-white/[0.1] hover:-translate-y-1 hover:shadow-[0_16px_48px_0_rgba(0,0,0,0.3),0_4px_12px_0_rgba(0,0,0,0.15)]",
          {
            "p-5 sm:p-6": padding === "sm",
            "p-6 sm:p-8": padding === "md",
            "p-7 sm:p-8 md:p-10": padding === "lg",
          },
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

GlassCard.displayName = "GlassCard";

export { GlassCard };
export type { GlassCardProps };
