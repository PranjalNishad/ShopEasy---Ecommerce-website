"use client";

import { useEffect, useMemo, useState } from "react";
import { selectCartTotals, useCartStore } from "@/store/cart-store";

/** Cart items, actions and derived totals in one ergonomic hook. */
export function useCart() {
  const items = useCartStore((s) => s.items);
  const addItem = useCartStore((s) => s.addItem);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const clear = useCartStore((s) => s.clear);

  const totals = useMemo(() => selectCartTotals(items), [items]);

  return { items, totals, addItem, removeItem, updateQuantity, clear };
}

/**
 * True once the client has mounted. Persisted (localStorage) cart values differ
 * from the server's empty render, so gate cart-count UI on this to avoid
 * hydration mismatches.
 */
export function useHasMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}
