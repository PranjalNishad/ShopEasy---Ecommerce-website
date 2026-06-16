"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { useHasMounted } from "@/hooks/use-cart";
import { ROUTES } from "@/constants/routes";

/** Cart icon link with a live item-count badge (hydration-safe). */
export function CartBadge() {
  const mounted = useHasMounted();
  const count = useCartStore((s) =>
    s.items.reduce((n, i) => n + i.quantity, 0),
  );
  const showCount = mounted && count > 0;

  return (
    <Link
      href={ROUTES.cart}
      className="relative grid size-10 place-items-center rounded-full text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      aria-label={`Cart${showCount ? `, ${count} items` : ""}`}
    >
      <ShoppingCart className="size-5" />
      {showCount && (
        <span
          aria-live="polite"
          className="absolute -right-0.5 -top-0.5 grid min-w-5 place-items-center rounded-full bg-brand-accent px-1 text-[11px] font-bold text-white"
        >
          {count}
        </span>
      )}
    </Link>
  );
}
