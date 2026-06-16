"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import { placeOrder } from "@/server/actions/order";
import { useCart, useHasMounted } from "@/hooks/use-cart";
import { CartSummary } from "@/components/cart/cart-summary";
import { EmptyState } from "@/components/common/empty-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { ROUTES } from "@/constants/routes";

const FIELDS = [
  { id: "fullName", label: "Full name", type: "text", autoComplete: "name" },
  { id: "email", label: "Email", type: "email", autoComplete: "email" },
  { id: "address", label: "Address", type: "text", autoComplete: "street-address" },
  { id: "city", label: "City", type: "text", autoComplete: "address-level2" },
  { id: "zip", label: "Postal code", type: "text", autoComplete: "postal-code" },
  { id: "country", label: "Country", type: "text", autoComplete: "country-name" },
] as const;

/**
 * Stage A checkout: collects shipping details and places a mock order
 * (clears the cart). Stage B replaces submit with a server action + DB order.
 */
export function CheckoutView() {
  const mounted = useHasMounted();
  const router = useRouter();
  const { status } = useSession();
  const { items, totals, clear } = useCart();
  const [submitting, setSubmitting] = useState(false);

  if (!mounted) {
    return <Skeleton className="h-96 w-full" />;
  }

  if (items.length === 0) {
    return (
      <EmptyState
        title="Nothing to check out"
        description="Your cart is empty. Add a few products first."
        action={
          <Button asChild>
            <Link href={ROUTES.products}>Browse products</Link>
          </Button>
        }
      />
    );
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (status !== "authenticated") {
      toast.info("Please sign in to complete your order.");
      router.push(`${ROUTES.login}?callbackUrl=${ROUTES.checkout}`);
      return;
    }

    setSubmitting(true);
    try {
      const res = await placeOrder({
        items: items.map((i) => ({ productId: i.id, quantity: i.quantity })),
      });
      if (res.error) {
        toast.error(res.error);
        return;
      }
      clear();
      toast.success("Order placed successfully!");
      router.push(ROUTES.orders);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <form onSubmit={onSubmit} className="rounded-xl border bg-card p-6">
        <h2 className="text-lg font-bold">Shipping details</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {FIELDS.map((f) => (
            <div key={f.id} className={f.id === "address" ? "sm:col-span-2" : ""}>
              <Label htmlFor={f.id}>{f.label}</Label>
              <Input
                id={f.id}
                name={f.id}
                type={f.type}
                autoComplete={f.autoComplete}
                required
                className="mt-1.5"
              />
            </div>
          ))}
        </div>
        <Button type="submit" size="lg" className="mt-6 w-full" disabled={submitting}>
          {submitting ? "Placing order…" : "Place order"}
        </Button>
      </form>

      <div className="lg:sticky lg:top-[calc(var(--header-height)+1.5rem)] lg:self-start">
        <CartSummary totals={totals} />
      </div>
    </div>
  );
}
