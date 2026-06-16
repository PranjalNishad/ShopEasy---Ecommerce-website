import { forwardRef } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "@/utils/cn";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Leading adornment (e.g. an icon). */
  leftSlot?: ReactNode;
  /** Trailing adornment (e.g. a submit button). */
  rightSlot?: ReactNode;
  wrapperClassName?: string;
}

/**
 * Text input with optional left/right slots. An accessible label must be
 * supplied via `aria-label` or an associated <label htmlFor>.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ leftSlot, rightSlot, className, wrapperClassName, ...props }, ref) => (
    <div
      className={cn(
        "flex w-full items-center gap-2 rounded-full border border-line bg-surface px-3 " +
          "shadow-xs focus-within:ring-2 focus-within:ring-[var(--c-ring)] focus-within:border-transparent",
        wrapperClassName,
      )}
    >
      {leftSlot}
      <input
        ref={ref}
        className={cn(
          "min-w-0 flex-1 bg-transparent py-2.5 text-sm text-content outline-none placeholder:text-muted",
          className,
        )}
        {...props}
      />
      {rightSlot}
    </div>
  ),
);

Input.displayName = "Input";
