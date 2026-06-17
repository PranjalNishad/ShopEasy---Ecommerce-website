/** Products listing page copy. Dynamic heading is composed in the page from these parts. */
export const PRODUCTS = {
  metaTitle: "All Products",
  metaDescription: "Browse the full ShopEasy catalog across every category.",
  /** Used when no category resolves and for the heading fallback. */
  fallbackLabel: "All Products",
  /** Subheading shown for a search query. */
  matchingSubheading: "Matching products",
  /** Prefix for the category subheading, e.g. "Explore our electronics". */
  exploreSubheadingPrefix: "Explore our",
  countLabel: { singular: "product", plural: "products" },
} as const;
