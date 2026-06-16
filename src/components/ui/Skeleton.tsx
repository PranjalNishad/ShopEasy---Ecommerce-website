import type { CSSProperties } from "react";
import { cn } from "@/utils/cn";

interface SkeletonProps {
  className?: string;
  /** Inline width (e.g. "60%", 120). */
  width?: string | number;
  height?: string | number;
  rounded?: "sm" | "md" | "lg" | "full";
}

const radii = {
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  full: "rounded-full",
} as const;

/** Shimmering placeholder block. Compose to build content skeletons. */
export function Skeleton({
  className,
  width,
  height,
  rounded = "md",
}: SkeletonProps) {
  const style: CSSProperties = { width, height };
  return (
    <span
      aria-hidden="true"
      className={cn("skeleton block", radii[rounded], className)}
      style={style}
    />
  );
}
