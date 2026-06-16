/**
 * Site-wide branding & business config.
 * Change brand identity, currency, and store policies from this one file.
 */
export const SITE = {
  name: "ShopEasy",
  tagline: "Your Shopping Partner",
  description:
    "Discover quality products at unbeatable prices. Shop electronics, fashion and more with confidence.",
  /** Public base URL — override via NEXT_PUBLIC_SITE_URL in production. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ogImage: "/og.png",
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
