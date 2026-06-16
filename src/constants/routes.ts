/** Centralized route paths. Reference these instead of hardcoding URLs. */
export const ROUTES = {
  home: "/",
  cart: "/cart",
  product: "/product/:id",
  productDetail: (id: number | string) => `/product/${id}`,
} as const;
