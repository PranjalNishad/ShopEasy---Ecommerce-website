/** Admin dashboard + new-product page copy. `stats[].icon` resolved by page icon map. */
export const ADMIN = {
  pageTitle: "Admin Dashboard",
  heading: "Admin Dashboard",
  addProductCta: "Add product",
  stats: [
    { key: "products", label: "Products", icon: "Package" },
    { key: "orders", label: "Orders", icon: "ShoppingCart" },
    { key: "users", label: "Users", icon: "Users" },
  ],
  productsHeading: "Products",
  tableHeaders: {
    product: "Product",
    category: "Category",
    price: "Price",
    stock: "Stock",
    actions: "Actions",
  },
} as const;

export const NEW_PRODUCT = {
  pageTitle: "New Product",
  backLabel: "Back to dashboard",
  heading: "Add Product",
} as const;
