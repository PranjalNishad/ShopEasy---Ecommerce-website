import type { Metadata } from "next";
import { CartView } from "@/components/cart/cart-view";
import { CART } from "@/constants/cart.data";

export const metadata: Metadata = {
  title: CART.pageTitle,
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return (
    <section className="container-app py-10">
      <h1 className="mb-6 text-2xl font-bold sm:text-3xl">{CART.heading}</h1>
      <CartView />
    </section>
  );
}
