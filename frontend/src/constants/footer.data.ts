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
      links: [
        { label: "Contact Us", href: "/contact" },
        { label: "About Us", href: "/about" },
        { label: "Careers", href: "/careers" },
        { label: "Stories", href: "/stories" },
        { label: "Press", href: "/press" },
      ],
    },
    {
      title: "Help",
      links: [
        { label: "Payments", href: "/payments" },
        { label: "Shipping", href: "/shipping" },
        { label: "Cancellation & Returns", href: "/cancellation-returns" },
        { label: "FAQ", href: "/faq" },
      ],
    },
    {
      title: "Policy",
      links: [
        { label: "Return Policy", href: "/return-policy" },
        { label: "Terms of Use", href: "/terms" },
        { label: "Security", href: "/security" },
        { label: "Privacy", href: "/privacy" },
        { label: "Sitemap", href: "/sitemap.xml" },
      ],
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
