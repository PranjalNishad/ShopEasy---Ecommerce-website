"use client";

import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart-store";
import type { Product } from "@shopeasy/backend/types";
import { cn } from "@/lib/utils";

interface AddToCartButtonProps {
  product: Product;
  quantity?: number;
  size?: "sm" | "default" | "lg";
  className?: string;
  label?: string;
}

/** Client island that adds a product to the persisted cart + toasts. */
export function AddToCartButton({
  product,
  quantity = 1,
  size = "default",
  className,
  label = "Add to Cart",
}: AddToCartButtonProps) {
  const addItem = useCartStore((s) => s.addItem);

  const handleClick = () => {
    addItem(product, quantity);
    toast.success(`${product.title} added to cart`);
  };

  return (
    <Button
      onClick={handleClick}
      size={size}
      className={cn("gap-2", className)}
    >
      <ShoppingCart className="size-4" aria-hidden="true" />
      {label}
    </Button>
  );
}
