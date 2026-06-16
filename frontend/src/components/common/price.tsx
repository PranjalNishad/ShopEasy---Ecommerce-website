import type { Product } from "@shopeasy/backend/types";
import { getPricing } from "@shopeasy/backend/pricing";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

interface PriceProps {
  product: Product;
  /** "stacked" = price row + savings line; "inline" = price · strike · % off. */
  layout?: "stacked" | "inline";
  /** Show the struck-through original price + savings (stacked layout). */
  showSavings?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const currentSize = {
  sm: "text-base",
  md: "text-lg",
  lg: "text-3xl",
} as const;

/** Consistent price block: current price, original strike-through, discount. */
export function Price({
  product,
  layout = "stacked",
  showSavings = true,
  size = "md",
  className,
}: PriceProps) {
  const pricing = getPricing(product);

  if (layout === "inline") {
    return (
      <div className={cn("flex flex-wrap items-baseline gap-x-2 gap-y-0.5", className)}>
        <span className={cn("font-bold text-foreground", currentSize[size])}>
          {formatPrice(pricing.current)}
        </span>
        <span className="text-sm text-muted-foreground line-through">
          {formatPrice(pricing.original)}
        </span>
        <span className="text-sm font-semibold text-emerald-600">
          {pricing.discountPercent}% off
        </span>
      </div>
    );
  }

  return (
    <div className={className}>
      <div className="flex items-baseline gap-2">
        <span className={cn("font-bold text-foreground", currentSize[size])}>
          {formatPrice(pricing.current)}
        </span>
        <span className="text-sm text-muted-foreground line-through">
          {formatPrice(pricing.original)}
        </span>
      </div>
      {showSavings && (
        <span className="text-sm font-medium text-success">
          You save {formatPrice(pricing.saved)} ({pricing.discountPercent}%)
        </span>
      )}
    </div>
  );
}
