import { useCallback, useMemo } from "react";
import type { ReactNode } from "react";
import type { CartItem, Product } from "@/types";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { getPricing } from "@/utils/pricing";
import { APP } from "@/constants/app";
import { CartContext, type CartContextValue } from "./cart";

/**
 * Single source of truth for the cart. Persists to localStorage and exposes
 * derived totals. Consumed via `useCart()` (see ./cart) — replaces the
 * prop-drilling and the two raw localStorage useEffects from the original App.
 */
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useLocalStorage<CartItem[]>(
    APP.cartStorageKey,
    [],
  );

  const addToCart = useCallback(
    (product: Product) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.id === product.id);
        if (existing) {
          return prev.map((i) =>
            i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i,
          );
        }
        return [...prev, { ...product, quantity: 1 }];
      });
    },
    [setItems],
  );

  const removeFromCart = useCallback(
    (productId: number) => {
      setItems((prev) => prev.filter((i) => i.id !== productId));
    },
    [setItems],
  );

  const updateQuantity = useCallback(
    (productId: number, quantity: number) => {
      setItems((prev) =>
        quantity <= 0
          ? prev.filter((i) => i.id !== productId)
          : prev.map((i) => (i.id === productId ? { ...i, quantity } : i)),
      );
    },
    [setItems],
  );

  const clearCart = useCallback(() => setItems([]), [setItems]);

  const value = useMemo<CartContextValue>(() => {
    const totalItems = items.reduce((n, i) => n + i.quantity, 0);
    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const savings = items.reduce(
      (sum, i) => sum + getPricing(i).saved * i.quantity,
      0,
    );
    return {
      items,
      totalItems,
      subtotal,
      savings,
      total: subtotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    };
  }, [items, addToCart, removeFromCart, updateQuantity, clearCart]);

  return <CartContext value={value}>{children}</CartContext>;
}
