/**
 * Landing hero content. Edit copy, CTAs, and perks here — no JSX changes needed.
 * `icon` is a lucide icon name resolved by the Hero component's icon map.
 */
import { ROUTES } from "@/constants/routes";

export const HERO = {
  badge: "Up to 40% off this week",
  title: "Find products that match your style",
  subtitle:
    "Discover quality products at unbeatable prices. Shop with confidence and style.",
  primaryCta: { label: "Shop Now", href: ROUTES.products },
  secondaryCta: {
    label: "Browse Categories",
    href: `${ROUTES.products}?category=electronics`,
  },
  perks: [
    { icon: "Truck", label: "Free Shipping" },
    { icon: "ShieldCheck", label: "Secure Payment" },
    { icon: "RotateCcw", label: "Easy Returns" },
  ],
  /** How many category quick-picks float beside the hero (excludes "all"). */
  floatingCategoryCount: 3,
} as const;
