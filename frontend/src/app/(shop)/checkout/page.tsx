import type { Metadata } from "next";
import { CheckoutView } from "@/components/checkout/checkout-view";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <section className="container-app py-10">
      <h1 className="mb-6 text-2xl font-bold sm:text-3xl">Checkout</h1>
      <CheckoutView />
    </section>
  );
}
