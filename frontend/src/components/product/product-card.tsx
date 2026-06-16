import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import type { Product } from "@shopeasy/backend/types";
import { Card } from "@/components/ui/card";
import { Price } from "@/components/common/price";
import { ProductRating } from "./product-rating";
import { AddToCartButton } from "./add-to-cart-button";
import { getPricing } from "@shopeasy/backend/pricing";
import { truncate } from "@shopeasy/backend/filter";
import { ROUTES } from "@/constants/routes";
import { APP_CONFIG } from "@/constants/config";

/** Product tile (Flipkart/Meesho style). Add-to-cart is a client island. */
export function ProductCard({ product }: { product: Product }) {
  const { discountPercent } = getPricing(product);
  const href = ROUTES.productDetail(product.id);

  return (
    <Card className="group flex h-full flex-col gap-0 overflow-hidden rounded-xl p-0 transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-lg)]">
      <Link
        href={href}
        className="relative block aspect-square overflow-hidden bg-white"
        aria-label={`View ${product.title}`}
      >
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-contain p-5 transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute left-0 top-3 rounded-r-full bg-rose-500 py-1 pl-2.5 pr-3 text-xs font-bold text-white shadow-sm">
          {discountPercent}% OFF
        </span>
        <button
          type="button"
          aria-label="Add to wishlist"
          className="absolute right-2.5 top-2.5 grid size-8 place-items-center rounded-full bg-white/90 text-foreground shadow-sm backdrop-blur transition-colors hover:text-rose-500"
        >
          <Heart className="size-4" />
        </button>
      </Link>

      <div className="flex flex-1 flex-col p-3.5">
        <p className="mb-0.5 text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {product.category}
        </p>
        <Link
          href={href}
          className="line-clamp-2 text-sm font-semibold leading-snug hover:text-primary"
        >
          {truncate(product.title, APP_CONFIG.cardDescriptionLimit)}
        </Link>

        <ProductRating
          value={product.rating.rate}
          count={product.rating.count}
          variant="pill"
          className="mt-2"
        />

        <Price product={product} layout="inline" size="md" className="mt-2.5" />

        <p className="mt-1 text-xs font-semibold text-emerald-600">
          Free Delivery
        </p>

        <div className="mt-auto pt-3.5">
          <AddToCartButton product={product} className="w-full" />
        </div>
      </div>
    </Card>
  );
}
