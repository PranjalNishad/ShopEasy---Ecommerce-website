import { Card, Skeleton } from "@/components/ui";

/** Loading placeholder mirroring ProductCard's layout. */
export function ProductCardSkeleton() {
  return (
    <Card className="flex h-full flex-col">
      <Skeleton className="aspect-[4/3] w-full" rounded="sm" />
      <div className="flex flex-1 flex-col gap-3 p-4">
        <Skeleton height={18} width="90%" />
        <Skeleton height={14} width="100%" />
        <Skeleton height={14} width="70%" />
        <Skeleton height={16} width="40%" />
        <div className="mt-2 flex items-center gap-2">
          <Skeleton height={44} className="flex-1" rounded="lg" />
          <Skeleton height={44} width={44} rounded="lg" />
        </div>
      </div>
    </Card>
  );
}
