/**
 * Product detail page copy. `perks[].icon` names are resolved by the page's icon map.
 * Title/description/breadcrumb category come from the product record at runtime.
 */
export const PRODUCT_DETAIL = {
  notFoundTitle: "Product not found",
  breadcrumb: { home: "Home", products: "Products" },
  perks: [
    { icon: "Truck", text: "Free shipping on this item" },
    { icon: "RotateCcw", text: "30-day easy returns" },
    { icon: "ShieldCheck", text: "Secure, encrypted checkout" },
  ],
  relatedHeading: "You may also like",
} as const;
