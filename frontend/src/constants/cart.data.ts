/**
 * Cart, summary, and checkout copy. Edit page titles, headings, empty states,
 * summary labels, and the checkout form fields here — no JSX changes needed.
 */
export const CART = {
  pageTitle: "Your Cart",
  heading: "Shopping Cart",
  empty: {
    title: "Your cart is empty",
    description: "Looks like you haven't added anything yet. Let's fix that.",
    cta: "Continue Shopping",
  },
  continueShopping: { prefix: "or", label: "continue shopping" },
} as const;

export const CART_SUMMARY = {
  title: "Order Summary",
  labels: {
    subtotal: "Subtotal",
    savings: "Savings",
    shipping: "Shipping",
    total: "Total",
  },
  shippingFree: "FREE",
  checkoutCta: "Proceed to Checkout",
  secureNote: "Secure checkout · 256-bit SSL",
} as const;

export const CHECKOUT = {
  pageTitle: "Checkout",
  heading: "Checkout",
  formTitle: "Shipping details",
  submit: "Place order",
  submitting: "Placing order…",
  signInPrompt: "Please sign in to complete your order.",
  orderPlaced: "Order placed successfully!",
  empty: {
    title: "Nothing to check out",
    description: "Your cart is empty. Add a few products first.",
    cta: "Browse products",
  },
  fields: [
    { id: "fullName", label: "Full name", type: "text", autoComplete: "name" },
    { id: "email", label: "Email", type: "email", autoComplete: "email" },
    { id: "address", label: "Address", type: "text", autoComplete: "street-address" },
    { id: "city", label: "City", type: "text", autoComplete: "address-level2" },
    { id: "zip", label: "Postal code", type: "text", autoComplete: "postal-code" },
    { id: "country", label: "Country", type: "text", autoComplete: "country-name" },
  ],
} as const;
