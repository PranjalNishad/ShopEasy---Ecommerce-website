import type { CategoryFilter, ProductCategory } from "./types";

export interface CategoryOption {
  /** Value used by the filter logic. */
  value: CategoryFilter;
  /** Human label shown in the UI. */
  label: string;
  /** Short descriptive subtitle (used on showcase cards). */
  tagline: string;
  /** Emoji/icon used on showcase cards. */
  icon: string;
  /**
   * Raw product categories this filter matches.
   * `undefined` for "all" (matches everything).
   */
  matches?: ProductCategory[];
}

/**
 * The category taxonomy. "fashion" is a synthetic bucket spanning both
 * clothing categories — preserves the original app's filtering semantics.
 */
export const CATEGORIES: CategoryOption[] = [
  { value: "all", label: "All Products", tagline: "Everything in store", icon: "🛍️" },
  {
    value: "electronics",
    label: "Electronics",
    tagline: "Latest gadgets",
    icon: "💻",
    matches: ["electronics"],
  },
  {
    value: "fashion",
    label: "Fashion",
    tagline: "Trendy styles",
    icon: "👔",
    matches: ["men's clothing", "women's clothing"],
  },
  {
    value: "jewelery",
    label: "Jewelry",
    tagline: "Elegant designs",
    icon: "💍",
    matches: ["jewelery"],
  },
];

/** Categories shown as quick-pick cards (excludes "all"). */
export const SHOWCASE_CATEGORIES = CATEGORIES.filter((c) => c.value !== "all");

/** Lookup a category option by its filter value. */
export const getCategory = (value: CategoryFilter): CategoryOption | undefined =>
  CATEGORIES.find((c) => c.value === value);
