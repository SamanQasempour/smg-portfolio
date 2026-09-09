import { cn } from "@/lib/utils";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export function Container({ children, className, id }: ContainerProps) {
  return (
    <div
      id={id}
      className={cn(
        "site-container w-full max-w-7xl mx-auto",
        className
      )}
    >
      {children}
    </div>
  );
}
