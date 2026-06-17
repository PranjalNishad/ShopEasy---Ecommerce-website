import type { Metadata } from "next";
import { CheckoutView } from "@/components/checkout/checkout-view";
import { CHECKOUT } from "@/constants/cart.data";

export const metadata: Metadata = {
  title: CHECKOUT.pageTitle,
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <section className="container-app py-10">
      <h1 className="mb-6 text-2xl font-bold sm:text-3xl">{CHECKOUT.heading}</h1>
      <CheckoutView />
    </section>
  );
}
