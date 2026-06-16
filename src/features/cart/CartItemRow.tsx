import { Link } from "react-router-dom";
import type { CartItem } from "@/types";
import { Button, Icon, QuantityStepper, Rating } from "@/components/ui";
import { formatPrice } from "@/utils/format";
import { ROUTES } from "@/constants/routes";

interface CartItemRowProps {
  item: CartItem;
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemove: (id: number) => void;
}

/** A single line in the cart: thumbnail, details, quantity, line total. */
export function CartItemRow({
  item,
  onUpdateQuantity,
  onRemove,
}: CartItemRowProps) {
  return (
    <li className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center">
      <Link
        to={ROUTES.productDetail(item.id)}
        className="grid h-24 w-24 shrink-0 place-items-center overflow-hidden rounded-lg border border-line bg-surface"
      >
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="h-full w-full object-contain p-2"
        />
      </Link>

      <div className="min-w-0 flex-1">
        <Link
          to={ROUTES.productDetail(item.id)}
          className="line-clamp-2 font-semibold text-content hover:text-primary"
        >
          {item.title}
        </Link>
        <p className="text-sm capitalize text-muted">{item.category}</p>
        <Rating
          value={item.rating.rate}
          count={item.rating.count}
          size={14}
          className="mt-1"
        />
        <p className="mt-1 text-sm text-muted">
          {formatPrice(item.price)} each
        </p>
      </div>

      <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
        <QuantityStepper
          value={item.quantity}
          onChange={(q) => onUpdateQuantity(item.id, q)}
          min={1}
        />
        <div className="text-right">
          <div className="font-bold text-content">
            {formatPrice(item.price * item.quantity)}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onRemove(item.id)}
            className="!px-2 text-danger hover:!bg-[var(--rose-50,#fff1f2)]"
            leftIcon={<Icon name="trash" size={16} />}
          >
            Remove
          </Button>
        </div>
      </div>
    </li>
  );
}
