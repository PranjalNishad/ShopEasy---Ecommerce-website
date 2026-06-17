/**
 * Footer content. Edit perks, link columns, contact info, socials, and accepted
 * payments here. `icon`/`social` names are resolved by the Footer's glyph maps.
 */
export const FOOTER = {
  perks: [
    { icon: "Truck", label: "Free Shipping", sub: "On all orders" },
    { icon: "ShieldCheck", label: "Secure Payment", sub: "100% protected" },
    { icon: "RotateCcw", label: "Easy Returns", sub: "30-day policy" },
  ],
  contact: {
    email: "support@shopeasy.com",
    address: "ShopEasy HQ, Bengaluru, India",
  },
  columns: [
    {
      title: "About",
      links: ["Contact Us", "About Us", "Careers", "Stories", "Press"],
    },
    {
      title: "Help",
      links: ["Payments", "Shipping", "Cancellation & Returns", "FAQ"],
    },
    {
      title: "Policy",
      links: ["Return Policy", "Terms of Use", "Security", "Privacy", "Sitemap"],
    },
  ],
  /** `key` selects the inline brand glyph; `href` is the profile URL. */
  social: [
    { key: "facebook", label: "Facebook", href: "#" },
    { key: "instagram", label: "Instagram", href: "#" },
    { key: "x", label: "X", href: "#" },
    { key: "youtube", label: "YouTube", href: "#" },
  ],
  paymentMethods: ["VISA", "MC", "AMEX", "UPI"],
} as const;
