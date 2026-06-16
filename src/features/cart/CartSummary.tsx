import { Button, Icon } from "@/components/ui";
import { formatPrice } from "@/utils/format";

interface CartSummaryProps {
  subtotal: number;
  savings: number;
  total: number;
  onCheckout?: () => void;
}

/** Order summary card: subtotal, savings, shipping, total + checkout CTA. */
export function CartSummary({
  subtotal,
  savings,
  total,
  onCheckout,
}: CartSummaryProps) {
  return (
    <div className="rounded-xl border border-line bg-surface p-6 shadow-card">
      <h2 className="text-lg font-bold text-content">Order Summary</h2>
      <dl className="mt-4 space-y-3 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted">Subtotal</dt>
          <dd className="font-medium text-content">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Savings</dt>
          <dd className="font-medium text-success">
            −{formatPrice(savings)}
          </dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Shipping</dt>
          <dd className="font-medium text-success">FREE</dd>
        </div>
        <div className="flex justify-between border-t border-line pt-3 text-base">
          <dt className="font-bold text-content">Total</dt>
          <dd className="font-bold text-content">{formatPrice(total)}</dd>
        </div>
      </dl>

      <Button
        fullWidth
        size="lg"
        className="mt-6"
        onClick={onCheckout}
        rightIcon={<Icon name="arrow-left" size={18} className="rotate-180" />}
      >
        Proceed to Checkout
      </Button>
      <p className="mt-3 text-center text-xs text-muted">
        Secure checkout · 256-bit SSL encryption
      </p>
    </div>
  );
}
