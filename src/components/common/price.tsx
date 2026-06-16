import type { Product } from "@/types";
import { getPricing } from "@/lib/pricing";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

interface PriceProps {
  product: Product;
  /** Show the struck-through original price + savings line. */
  showSavings?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const currentSize = {
  sm: "text-base",
  md: "text-xl",
  lg: "text-3xl",
} as const;

/** Consistent price block: current price, original strike-through, savings. */
export function Price({
  product,
  showSavings = true,
  size = "md",
  className,
}: PriceProps) {
  const pricing = getPricing(product);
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
