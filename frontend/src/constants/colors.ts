/**
 * Color tokens (JS access). Values are CSS-var references resolved at runtime,
 * so the single source of truth stays in `src/app/globals.css`. Use Tailwind
 * utilities (`bg-primary`, `text-muted-foreground`) in markup; reach for these
 * only when a color is needed in JS (charts, canvas, inline styles).
 */
export const COLORS = {
  primary: "var(--primary)",
  primaryForeground: "var(--primary-foreground)",
  secondary: "var(--secondary)",
  accent: "var(--brand-accent)",
  background: "var(--background)",
  foreground: "var(--foreground)",
  muted: "var(--muted-foreground)",
  border: "var(--border)",
  ring: "var(--ring)",
  success: "var(--success)",
  warning: "var(--warning)",
  destructive: "var(--destructive)",
} as const;
