import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { formatPrice } from "@/lib/format";
import type { CartTotals } from "@/store/cart-store";
import { ROUTES } from "@/constants/routes";

/** Order summary card: subtotal, savings, shipping, total + checkout CTA. */
export function CartSummary({ totals }: { totals: CartTotals }) {
  return (
    <div className="rounded-xl border bg-card p-6 shadow-[var(--shadow-card)]">
      <h2 className="text-lg font-bold">Order Summary</h2>
      <dl className="mt-4 space-y-3 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Subtotal</dt>
          <dd className="font-medium">{formatPrice(totals.subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Savings</dt>
          <dd className="font-medium text-success">−{formatPrice(totals.savings)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Shipping</dt>
          <dd className="font-medium text-success">FREE</dd>
        </div>
        <Separator />
        <div className="flex justify-between text-base">
          <dt className="font-bold">Total</dt>
          <dd className="font-bold">{formatPrice(totals.total)}</dd>
        </div>
      </dl>

      <Button asChild size="lg" className="mt-6 w-full">
        <Link href={ROUTES.checkout}>Proceed to Checkout</Link>
      </Button>
      <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
        <ShieldCheck className="size-3.5" /> Secure checkout · 256-bit SSL
      </p>
    </div>
  );
}
