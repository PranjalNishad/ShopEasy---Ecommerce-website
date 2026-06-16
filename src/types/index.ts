/**
 * Shared domain types for ShopEasy.
 * Single source of truth for product/cart shapes consumed across the app.
 */

/** Raw category strings as they appear in the product data. */
export type ProductCategory =
  | "men's clothing"
  | "women's clothing"
  | "electronics"
  | "jewelery";

export interface Rating {
  rate: number;
  count: number;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: ProductCategory;
  image: string;
  rating: Rating;
}

/** A product in the cart, augmented with a quantity. */
export interface CartItem extends Product {
  quantity: number;
}

/** UI-level category filter — includes the synthetic "all" and "fashion" buckets. */
export type CategoryFilter = "all" | "fashion" | ProductCategory;

/** Authentication role (mirrors the Prisma `Role` enum; string-typed for edge). */
export type AppRole = "USER" | "ADMIN";

/** Derived pricing for a product (deterministic, see utils/pricing.ts). */
export interface ProductPricing {
  /** The price the customer pays (the catalog price). */
  current: number;
  /** Slashed "was" price used to show a discount. */
  original: number;
  /** Whole-number discount percentage, e.g. 25. */
  discountPercent: number;
  /** Absolute amount saved (original - current). */
  saved: number;
}
