/** App-level behavioral constants (non-visual magic values live here). */
export const APP = {
  /** localStorage key for cart persistence. */
  cartStorageKey: "shopEasyCart",
  /** Debounce delay (ms) for the search input. */
  searchDebounceMs: 300,
  /** Simulated network delay (ms) so skeleton loaders are demonstrable. */
  loadingDelayMs: 600,
  /** Max characters of a product description shown on a card before truncating. */
  cardDescriptionLimit: 80,
} as const;
