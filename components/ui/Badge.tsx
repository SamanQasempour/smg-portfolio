import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "primary" | "accent";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 text-xs font-medium rounded-full",
        "transition-colors duration-200",
        {
          "bg-white/10 text-text-secondary border border-border": variant === "default",
          "bg-primary/15 text-primary-light border border-primary/20":
            variant === "primary",
          "bg-accent/15 text-accent-light border border-accent/20":
            variant === "accent",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
