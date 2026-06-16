import type { Product } from "@/types";
import { ProductCard } from "./ProductCard";
import { ProductCardSkeleton } from "./ProductCardSkeleton";
import { EmptyState, Button, Icon } from "@/components/ui";

interface ProductGridProps {
  products: Product[];
  loading?: boolean;
  onAddToCart: (product: Product) => void;
  /** How many skeletons to render while loading. */
  skeletonCount?: number;
  onClearFilters?: () => void;
}

const gridClass =
  "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

/** Responsive product grid with skeleton + empty states. */
export function ProductGrid({
  products,
  loading = false,
  onAddToCart,
  skeletonCount = 8,
  onClearFilters,
}: ProductGridProps) {
  if (loading) {
    return (
      <div className={gridClass} aria-busy="true" aria-label="Loading products">
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <EmptyState
        icon={<Icon name="search" size={28} />}
        title="No products found"
        description="Try adjusting your search or browse all categories."
        action={
          onClearFilters && (
            <Button variant="outline" onClick={onClearFilters}>
              Clear filters
            </Button>
          )
        }
      />
    );
  }

  return (
    <div className={gridClass}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}
