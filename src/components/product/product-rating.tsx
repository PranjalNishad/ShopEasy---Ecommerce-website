import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatCount } from "@/lib/format";

interface ProductRatingProps {
  value: number;
  count?: number;
  size?: number;
  className?: string;
}

/** Five-star rating display with optional review count. */
export function ProductRating({
  value,
  count,
  size = 16,
  className,
}: ProductRatingProps) {
  const rounded = Math.round(value);
  return (
    <div
      className={cn("flex items-center gap-1.5", className)}
      aria-label={`Rated ${value} out of 5`}
    >
      <div className="flex" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={size}
            className={
              i < rounded
                ? "fill-amber-400 text-amber-400"
                : "fill-muted text-muted-foreground/30"
            }
          />
        ))}
      </div>
      <span className="text-sm text-muted-foreground">
        {value.toFixed(1)}
        {typeof count === "number" && <span className="ml-1">({formatCount(count)})</span>}
      </span>
    </div>
  );
}
