import { SearchX } from "lucide-react";
import Link from "next/link";
import type { Product } from "@shopeasy/backend/types";
import { ProductCard } from "./product-card";
import { EmptyState } from "@/components/common/empty-state";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

/** Responsive product grid with a built-in empty state. */
export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <EmptyState
        icon={<SearchX className="size-7" />}
        title="No products found"
        description="Try adjusting your search or browse all categories."
        action={
          <Button asChild variant="outline">
            <Link href={ROUTES.products}>Clear filters</Link>
          </Button>
        }
      />
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
