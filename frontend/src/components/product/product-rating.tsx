import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatCount } from "@/lib/format";

interface ProductRatingProps {
  value: number;
  count?: number;
  size?: number;
  className?: string;
  /** "stars" = five-star row; "pill" = Flipkart-style green rating chip. */
  variant?: "stars" | "pill";
}

/** Product rating display — star row or compact green pill + review count. */
export function ProductRating({
  value,
  count,
  size = 16,
  className,
  variant = "stars",
}: ProductRatingProps) {
  if (variant === "pill") {
    return (
      <div
        className={cn("flex items-center gap-2", className)}
        aria-label={`Rated ${value} out of 5`}
      >
        <span className="inline-flex items-center gap-1 rounded bg-emerald-600 px-1.5 py-0.5 text-xs font-bold text-white">
          {value.toFixed(1)}
          <Star className="size-3 fill-white" aria-hidden="true" />
        </span>
        {typeof count === "number" && (
          <span className="text-xs font-medium text-muted-foreground">
            ({formatCount(count)})
          </span>
        )}
      </div>
    );
  }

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
