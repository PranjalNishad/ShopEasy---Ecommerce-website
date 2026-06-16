"use client";

import { useRouter } from "next/navigation";
import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart-store";
import type { Product } from "@shopeasy/backend/types";
import { ROUTES } from "@/constants/routes";

/** Add-to-cart + Buy-now actions for the product detail page. */
export function ProductActions({ product }: { product: Product }) {
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);

  const add = () => {
    addItem(product);
    toast.success(`${product.title} added to cart`);
  };

  const buyNow = () => {
    addItem(product);
    router.push(ROUTES.checkout);
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Button size="lg" className="gap-2 sm:flex-1" onClick={add}>
        <ShoppingCart className="size-4" /> Add to Cart
      </Button>
      <Button size="lg" variant="secondary" onClick={buyNow}>
        Buy Now
      </Button>
    </div>
  );
}
