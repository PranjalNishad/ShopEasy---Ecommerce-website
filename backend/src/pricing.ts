import type { Product, ProductPricing } from "./types";

const MIN_DISCOUNT = 10;
const MAX_DISCOUNT = 40;

/**
 * Deterministic discount percentage seeded by product id.
 *
 * The original implementation called `Math.random()` on every render, so the
 * badge, "original" price and "you save" line constantly changed and
 * contradicted each other. Seeding by id makes the discount stable across
 * renders and internally consistent, while still varying per product.
 */
const discountForId = (id: number): number => {
  const span = MAX_DISCOUNT - MIN_DISCOUNT + 1;
  // Simple deterministic hash of the id.
  const hashed = Math.abs(Math.sin(id) * 10000);
  return MIN_DISCOUNT + Math.floor(hashed % span);
};

/**
 * Derive consistent pricing for a product. The catalog `price` is what the
 * customer pays; we reconstruct a higher "original" price from the discount.
 */
export const getPricing = (product: Product): ProductPricing => {
  const discountPercent = discountForId(product.id);
  const current = product.price;
  const original = current / (1 - discountPercent / 100);
  return {
    current,
    original,
    discountPercent,
    saved: original - current,
  };
};
