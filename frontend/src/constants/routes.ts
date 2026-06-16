/** Centralized route paths. Reference these instead of hardcoding URLs. */
export const ROUTES = {
  home: "/",
  products: "/products",
  product: "/products/[id]",
  productDetail: (id: number | string) => `/products/${id}`,
  cart: "/cart",
  checkout: "/checkout",
  login: "/login",
  register: "/register",
  forgotPassword: "/forgot-password",
  account: "/account",
  orders: "/account/orders",
  admin: "/admin",
} as const;

/** Primary navigation links (label → href). */
export const NAV_LINKS = [
  { label: "Home", href: ROUTES.home },
  { label: "Products", href: ROUTES.products },
] as const;
