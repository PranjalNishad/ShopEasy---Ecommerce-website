"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCart, useHasMounted } from "@/hooks/use-cart";
import { CartItemRow } from "./cart-item-row";
import { CartSummary } from "./cart-summary";
import { EmptyState } from "@/components/common/empty-state";
import { ProductCardSkeleton } from "@/components/product/product-card-skeleton";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { CART } from "@/constants/cart.data";

/** Client cart orchestrator: reads the persisted store, renders rows + summary. */
export function CartView() {
  const mounted = useHasMounted();
  const { items, totals, updateQuantity, removeItem } = useCart();

  if (!mounted) {
    return (
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          <ProductCardSkeleton />
          <ProductCardSkeleton />
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <EmptyState
        icon={<ShoppingCart className="size-7" />}
        title={CART.empty.title}
        description={CART.empty.description}
        action={
          <Button asChild>
            <Link href={ROUTES.products}>{CART.empty.cta}</Link>
          </Button>
        }
      />
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <ul className="divide-y rounded-xl border bg-card px-4 sm:px-6">
        {items.map((item) => (
          <CartItemRow
            key={item.id}
            item={item}
            onUpdateQuantity={updateQuantity}
            onRemove={removeItem}
          />
        ))}
      </ul>
      <div className="lg:sticky lg:top-[calc(var(--header-height)+1.5rem)] lg:self-start">
        <CartSummary totals={totals} />
        <p className="mt-4 text-center text-sm text-muted-foreground">
          {CART.continueShopping.prefix}{" "}
          <Link href={ROUTES.products} className="font-medium text-primary hover:underline">
            {CART.continueShopping.label}
          </Link>
        </p>
      </div>
    </div>
  );
}
