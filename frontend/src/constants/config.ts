/**
 * App-level behavioral configuration (non-visual magic values).
 * Re-exports SITE branding for a single import surface.
 */
export { SITE } from "@/config/site";

export const APP_CONFIG = {
  /** localStorage key for the persisted Zustand cart. */
  cartStorageKey: "shopeasy-cart",
  /** Debounce (ms) for the search input. */
  searchDebounceMs: 300,
  /** Products per page in listings. */
  pageSize: 12,
  /** Max characters of a product description shown on a card. */
  cardDescriptionLimit: 90,
  /** Free shipping threshold (currency units). */
  freeShippingThreshold: 0,
} as const;
