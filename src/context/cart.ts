import { createContext, useContext } from "react";
import type { CartItem, Product } from "@/types";

export interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  savings: number;
  total: number;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
}

export const CartContext = createContext<CartContextValue | null>(null);

/** Access the cart. Must be used within <CartProvider>. */
export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
