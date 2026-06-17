/** Auth screen copy (login / register / forgot). Edit titles, CTAs, demo creds here. */
export type AuthMode = "login" | "register" | "forgot";

export const AUTH_COPY: Record<
  AuthMode,
  { title: string; subtitle: string; cta: string }
> = {
  login: { title: "Welcome back", subtitle: "Sign in to your account", cta: "Sign in" },
  register: {
    title: "Create account",
    subtitle: "Start shopping in minutes",
    cta: "Create account",
  },
  forgot: {
    title: "Reset password",
    subtitle: "We'll email you a reset link",
    cta: "Send reset link",
  },
} as const;

/** Demo credentials shown on the login screen. */
export const AUTH_DEMO = {
  label: "Demo:",
  email: "user@shopeasy.com",
  password: "user1234",
} as const;

/** Browser tab / SEO titles for each auth route. */
export const AUTH_PAGE_TITLES: Record<AuthMode, string> = {
  login: "Sign in",
  register: "Create account",
  forgot: "Reset password",
} as const;
