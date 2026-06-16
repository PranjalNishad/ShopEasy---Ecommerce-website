import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "@/context/CartContext";
import { AppRoutes } from "@/routes/AppRoutes";

/** Composition root: router + global providers wrapping the route tree. */
export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <AppRoutes />
      </CartProvider>
    </BrowserRouter>
  );
}
