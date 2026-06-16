import type { HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Add hover elevation + lift (for interactive cards). */
  interactive?: boolean;
}

/** Surface container with consistent radius, border and shadow. */
export function Card({ interactive, className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "bg-surface border border-line rounded-xl shadow-card overflow-hidden",
        interactive &&
          "transition duration-250 hover:shadow-lg hover:-translate-y-1",
        className,
      )}
      {...props}
    />
  );
}
