/**
 * Site-wide branding & business config.
 * Change brand identity, currency, and store policies from this one file.
 */
export const SITE = {
  name: "ShopEasy",
  tagline: "Your Shopping Partner",
  description: "Discover quality products at unbeatable prices.",
  currency: "USD",
  locale: "en-US",
  /** Free shipping is offered above this subtotal (in currency units). */
  freeShippingThreshold: 0,
  /** Flat shipping fee applied when below the threshold. */
  shippingFee: 0,
  social: {
    twitter: "#",
    instagram: "#",
    facebook: "#",
  },
} as const;

export type SiteConfig = typeof SITE;
