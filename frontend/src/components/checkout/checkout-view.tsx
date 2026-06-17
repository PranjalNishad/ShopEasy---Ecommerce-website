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
import { CHECKOUT } from "@/constants/cart.data";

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
        title={CHECKOUT.empty.title}
        description={CHECKOUT.empty.description}
        action={
          <Button asChild>
            <Link href={ROUTES.products}>{CHECKOUT.empty.cta}</Link>
          </Button>
        }
      />
    );
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (status !== "authenticated") {
      toast.info(CHECKOUT.signInPrompt);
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
      toast.success(CHECKOUT.orderPlaced);
      router.push(ROUTES.orders);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <form onSubmit={onSubmit} className="rounded-xl border bg-card p-6">
        <h2 className="text-lg font-bold">{CHECKOUT.formTitle}</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {CHECKOUT.fields.map((f) => (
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
          {submitting ? CHECKOUT.submitting : CHECKOUT.submit}
        </Button>
      </form>

      <div className="lg:sticky lg:top-[calc(var(--header-height)+1.5rem)] lg:self-start">
        <CartSummary totals={totals} />
      </div>
    </div>
  );
}
