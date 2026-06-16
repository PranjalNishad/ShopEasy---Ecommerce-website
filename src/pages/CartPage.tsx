import { Link, useNavigate } from "react-router-dom";
import { CartItemRow } from "@/features/cart/CartItemRow";
import { CartSummary } from "@/features/cart/CartSummary";
import { Button, EmptyState, Icon } from "@/components/ui";
import { useCart } from "@/context/cart";
import { ROUTES } from "@/constants/routes";

/** Shopping cart page: line items + order summary, or an empty state. */
export function CartPage() {
  const navigate = useNavigate();
  const { items, subtotal, savings, total, updateQuantity, removeFromCart } =
    useCart();

  const itemCount = items.reduce((n, i) => n + i.quantity, 0);

  return (
    <section className="container-app py-10">
      <div className="mb-6 flex items-center gap-3">
        <Button
          variant="ghost"
          className="!px-0 w-10"
          aria-label="Back to shopping"
          onClick={() => navigate(ROUTES.home)}
        >
          <Icon name="arrow-left" />
        </Button>
        <h1 className="text-2xl font-bold text-content sm:text-3xl">
          Shopping Cart
        </h1>
        {itemCount > 0 && (
          <span className="text-muted">
            ({itemCount} {itemCount === 1 ? "item" : "items"})
          </span>
        )}
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={<Icon name="cart" size={28} />}
          title="Your cart is empty"
          description="Looks like you haven't added anything yet. Let's fix that."
          action={
            <Button onClick={() => navigate(ROUTES.home)}>
              Continue Shopping
            </Button>
          }
        />
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <ul className="divide-y divide-[var(--c-border)] rounded-xl border border-line bg-surface px-4 sm:px-6">
            {items.map((item) => (
              <CartItemRow
                key={item.id}
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeFromCart}
              />
            ))}
          </ul>

          <div className="lg:sticky lg:top-[calc(var(--header-height)+1.5rem)] lg:self-start">
            <CartSummary
              subtotal={subtotal}
              savings={savings}
              total={total}
            />
            <p className="mt-4 text-center text-sm text-muted">
              or{" "}
              <Link to={ROUTES.home} className="font-medium text-primary hover:underline">
                continue shopping
              </Link>
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
