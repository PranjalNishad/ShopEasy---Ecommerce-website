import { memo } from "react";
import { Link } from "react-router-dom";
import type { Product } from "@/types";
import { Card, Badge, Rating, Button, Icon } from "@/components/ui";
import { formatPrice } from "@/utils/format";
import { getPricing } from "@/utils/pricing";
import { truncate } from "@/utils/filter";
import { ROUTES } from "@/constants/routes";
import { APP } from "@/constants/app";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

/**
 * Product tile. Pricing is derived deterministically from the product id
 * (see utils/pricing) so the discount no longer flickers between renders.
 * Memoized — re-renders only when its product or handler changes.
 */
function ProductCardComponent({ product, onAddToCart }: ProductCardProps) {
  const pricing = getPricing(product);
  const detailUrl = ROUTES.productDetail(product.id);

  return (
    <Card interactive className="group flex h-full flex-col">
      <Link
        to={detailUrl}
        className="relative block aspect-[4/3] overflow-hidden bg-surface-muted"
        aria-label={`View ${product.title}`}
      >
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-3 top-3 flex justify-between">
          <Badge tone="neutral">{product.category}</Badge>
          <Badge tone="danger">-{pricing.discountPercent}%</Badge>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <Link
          to={detailUrl}
          className="font-semibold text-content line-clamp-2 hover:text-primary"
        >
          {product.title}
        </Link>
        <p className="mt-1 text-sm text-muted line-clamp-2">
          {truncate(product.description, APP.cardDescriptionLimit)}
        </p>

        <Rating
          value={product.rating.rate}
          count={product.rating.count}
          className="mt-3"
        />

        <div className="mt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-content">
              {formatPrice(pricing.current)}
            </span>
            <span className="text-sm text-muted line-through">
              {formatPrice(pricing.original)}
            </span>
          </div>
          <span className="text-sm font-medium text-success">
            You save {formatPrice(pricing.saved)}
          </span>
        </div>

        <div className="mt-auto flex items-center gap-2 pt-4">
          <Button
            fullWidth
            onClick={() => onAddToCart(product)}
            leftIcon={<Icon name="cart" size={18} />}
          >
            Add to Cart
          </Button>
          <Button
            variant="outline"
            aria-label="Add to wishlist"
            className="!px-0 w-11 shrink-0"
          >
            <Icon name="heart" size={18} />
          </Button>
        </div>
      </div>
    </Card>
  );
}

export const ProductCard = memo(ProductCardComponent);
