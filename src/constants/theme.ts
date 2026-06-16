/**
 * TypeScript mirror of the CSS design tokens (see src/styles/tokens.css).
 * Use these when a value is needed in JS (e.g. animation timing, breakpoint
 * math). For styling, prefer the Tailwind utilities that read the same tokens.
 * Keep this in sync with tokens.css — it is the JS-facing twin, not a 2nd source.
 */

export const COLORS = {
  primary: "var(--c-primary)",
  primaryHover: "var(--c-primary-hover)",
  accent: "var(--c-accent)",
  bg: "var(--c-bg)",
  surface: "var(--c-surface)",
  text: "var(--c-text)",
  muted: "var(--c-muted)",
  border: "var(--c-border)",
  success: "var(--c-success)",
  warning: "var(--c-warning)",
  danger: "var(--c-danger)",
} as const;

export const SPACING = {
  xs: "0.25rem",
  sm: "0.5rem",
  md: "1rem",
  lg: "1.5rem",
  xl: "2rem",
  "2xl": "3rem",
} as const;

/** Min-width breakpoints (px) — aligned with Tailwind's defaults. */
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

export const RADIUS = {
  sm: "var(--rad-sm)",
  md: "var(--rad-md)",
  lg: "var(--rad-lg)",
  xl: "var(--rad-xl)",
  full: "var(--rad-full)",
} as const;

export const SHADOWS = {
  sm: "var(--sh-sm)",
  md: "var(--sh-md)",
  lg: "var(--sh-lg)",
  xl: "var(--sh-xl)",
} as const;

export const Z_INDEX = {
  dropdown: 100,
  sticky: 200,
  overlay: 300,
  drawer: 400,
  modal: 500,
  toast: 600,
} as const;

export const DURATION = {
  fast: 150,
  base: 250,
  slow: 400,
} as const;
