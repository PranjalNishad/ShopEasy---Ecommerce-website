/** Spacing scale (rem). Mirrors Tailwind's spacing for JS-side math. */
export const SPACING = {
  xs: "0.25rem",
  sm: "0.5rem",
  md: "1rem",
  lg: "1.5rem",
  xl: "2rem",
  "2xl": "3rem",
  "3xl": "4rem",
} as const;

export const LAYOUT = {
  containerMax: "var(--container-max)",
  headerHeight: "var(--header-height)",
} as const;
