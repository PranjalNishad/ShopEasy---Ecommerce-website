import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Package } from "lucide-react";
import { db } from "@shopeasy/backend/db";
import { getCurrentUser } from "@/server/session";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/common/empty-state";
import { formatPrice } from "@/lib/format";
import { ROUTES } from "@/constants/routes";
import { ORDERS } from "@/constants/account.data";

export const metadata: Metadata = {
  title: ORDERS.pageTitle,
  robots: { index: false, follow: false },
};

const STATUS_TONE: Record<string, "default" | "secondary"> = {
  PENDING: "secondary",
  PAID: "default",
  SHIPPED: "default",
  DELIVERED: "default",
  CANCELLED: "secondary",
};

export default async function OrdersPage() {
  const user = await getCurrentUser();
  const orders = await db.order.findMany({
    where: { userId: user!.id },
    include: { items: { include: { product: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <section className="container-app max-w-3xl py-10">
      <h1 className="mb-6 text-2xl font-bold sm:text-3xl">{ORDERS.heading}</h1>

      {orders.length === 0 ? (
        <EmptyState
          icon={<Package className="size-7" />}
          title={ORDERS.empty.title}
          description={ORDERS.empty.description}
          action={
            <Button asChild>
              <Link href={ROUTES.products}>{ORDERS.empty.cta}</Link>
            </Button>
          }
        />
      ) : (
        <ul className="space-y-4">
          {orders.map((order) => (
            <li key={order.id} className="rounded-xl border bg-card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
                <div>
                  <p className="font-semibold">
                    {ORDERS.orderPrefix}
                    {order.id.slice(-8).toUpperCase()}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {order.createdAt.toLocaleDateString()} ·{" "}
                    {formatPrice(Number(order.total))}
                  </p>
                </div>
                <Badge variant={STATUS_TONE[order.status]}>{order.status}</Badge>
              </div>
              <ul className="mt-3 space-y-3">
                {order.items.map((item) => (
                  <li key={item.id} className="flex items-center gap-3">
                    <div className="relative size-12 shrink-0 overflow-hidden rounded border bg-background">
                      <Image
                        src={item.product.image}
                        alt={item.product.title}
                        fill
                        sizes="48px"
                        className="object-contain p-1"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <Link
                        href={ROUTES.productDetail(item.productId)}
                        className="line-clamp-1 text-sm font-medium hover:text-primary"
                      >
                        {item.product.title}
                      </Link>
                      <p className="text-xs text-muted-foreground">
                        {ORDERS.qtyLabel} {item.quantity} ·{" "}
                        {formatPrice(Number(item.price))}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
