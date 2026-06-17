/** Account + orders page copy. */
export const ACCOUNT = {
  pageTitle: "Your Account",
  heading: "Your Account",
  nameFallback: "Customer",
  adminBadge: "Admin",
  cards: {
    orders: { title: "Orders", description: "Track and review your purchases" },
    admin: { title: "Admin dashboard", description: "Manage products and orders" },
  },
  continueCta: "Continue shopping",
} as const;

export const ORDERS = {
  pageTitle: "Your Orders",
  heading: "Your Orders",
  empty: {
    title: "No orders yet",
    description: "When you place an order it will appear here.",
    cta: "Start shopping",
  },
  orderPrefix: "Order #",
  qtyLabel: "Qty",
} as const;
