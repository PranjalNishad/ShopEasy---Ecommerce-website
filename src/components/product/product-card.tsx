import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import type { Product } from "@/types";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Price } from "@/components/common/price";
import { ProductRating } from "./product-rating";
import { AddToCartButton } from "./add-to-cart-button";
import { getPricing } from "@/lib/pricing";
import { truncate } from "@/lib/filter";
import { ROUTES } from "@/constants/routes";
import { APP_CONFIG } from "@/constants/config";

/** Product tile. Server-rendered; the add-to-cart action is a client island. */
export function ProductCard({ product }: { product: Product }) {
  const { discountPercent } = getPricing(product);
  const href = ROUTES.productDetail(product.id);

  return (
    <Card className="group flex h-full flex-col gap-0 overflow-hidden p-0 transition-shadow hover:shadow-[var(--shadow-lg)]">
      <Link
        href={href}
        className="relative block aspect-[4/3] overflow-hidden bg-muted"
        aria-label={`View ${product.title}`}
      >
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-3 top-3 flex justify-between">
          <Badge variant="secondary" className="capitalize">
            {product.category}
          </Badge>
          <Badge variant="destructive">-{discountPercent}%</Badge>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <Link
          href={href}
          className="line-clamp-2 font-semibold leading-snug hover:text-primary"
        >
          {product.title}
        </Link>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
          {truncate(product.description, APP_CONFIG.cardDescriptionLimit)}
        </p>

        <ProductRating
          value={product.rating.rate}
          count={product.rating.count}
          className="mt-3"
        />

        <Price product={product} className="mt-3" />

        <div className="mt-auto flex items-center gap-2 pt-4">
          <AddToCartButton product={product} className="flex-1" />
          <Button
            variant="outline"
            size="icon"
            aria-label="Add to wishlist"
            className="shrink-0"
          >
            <Heart className="size-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
