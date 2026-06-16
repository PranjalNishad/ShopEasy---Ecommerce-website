import { Icon } from "./Icon";
import { cn } from "@/utils/cn";
import { formatCount } from "@/utils/format";

interface RatingProps {
  /** Rating value 0–5. */
  value: number;
  count?: number;
  size?: number;
  className?: string;
}

/** Five-star rating display with optional review count. */
export function Rating({ value, count, size = 16, className }: RatingProps) {
  const rounded = Math.round(value);
  return (
    <div
      className={cn("flex items-center gap-1.5", className)}
      aria-label={`Rated ${value} out of 5`}
    >
      <div className="flex" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <Icon
            key={i}
            name="star"
            size={size}
            fill={i < rounded ? "currentColor" : "none"}
            className={i < rounded ? "text-amber-400" : "text-[var(--slate-300)]"}
            stroke={i < rounded ? "none" : "currentColor"}
          />
        ))}
      </div>
      <span className="text-sm text-muted">
        {value.toFixed(1)}
        {typeof count === "number" && (
          <span className="ml-1">({formatCount(count)})</span>
        )}
      </span>
    </div>
  );
}
