import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

/** Loading placeholder mirroring ProductCard's layout. */
export function ProductCardSkeleton() {
  return (
    <Card className="flex h-full flex-col gap-0 overflow-hidden p-0">
      <Skeleton className="aspect-[4/3] w-full rounded-none" />
      <div className="flex flex-1 flex-col gap-3 p-4">
        <Skeleton className="h-4 w-[90%]" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-2/3" />
        <Skeleton className="h-5 w-2/5" />
        <div className="mt-2 flex items-center gap-2">
          <Skeleton className="h-9 flex-1" />
          <Skeleton className="size-9" />
        </div>
      </div>
    </Card>
  );
}

/** Grid of card skeletons for list-level loading states. */
export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
