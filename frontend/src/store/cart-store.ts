import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, Product } from "@shopeasy/backend/types";
import { getPricing } from "@shopeasy/backend/pricing";
import { APP_CONFIG } from "@/constants/config";

interface CartState {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clear: () => void;
}

/**
 * Client cart state, persisted to localStorage. Replaces the Context-based cart
 * from the Vite app. Derived totals are computed via the selectors below so the
 * store stays minimal and components subscribe only to what they need.
 */
export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (product, quantity = 1) =>
        set((state) => {
          const existing = state.items.find((i) => i.id === product.id);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === product.id
                  ? { ...i, quantity: i.quantity + quantity }
                  : i,
              ),
            };
          }
          return { items: [...state.items, { ...product, quantity }] };
        }),
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((i) => i.id !== productId),
        })),
      updateQuantity: (productId, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((i) => i.id !== productId)
              : state.items.map((i) =>
                  i.id === productId ? { ...i, quantity } : i,
                ),
        })),
      clear: () => set({ items: [] }),
    }),
    { name: APP_CONFIG.cartStorageKey },
  ),
);

/** Derived cart totals (subtotal, discount savings, item count). */
export interface CartTotals {
  totalItems: number;
  subtotal: number;
  savings: number;
  total: number;
}

export function selectCartTotals(items: CartItem[]): CartTotals {
  const totalItems = items.reduce((n, i) => n + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const savings = items.reduce(
    (sum, i) => sum + getPricing(i).saved * i.quantity,
    0,
  );
  return { totalItems, subtotal, savings, total: subtotal };
}
