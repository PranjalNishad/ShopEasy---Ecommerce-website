import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type Tone = "primary" | "accent" | "success" | "danger" | "neutral";

interface BadgeProps {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}

const tones: Record<Tone, string> = {
  primary: "bg-primary text-primary-fg",
  accent: "bg-accent text-white",
  success: "bg-success text-white",
  danger: "bg-danger text-white",
  neutral: "bg-surface-muted text-content",
};

/** Small pill label for categories, discounts, statuses. */
export function Badge({ children, tone = "primary", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
