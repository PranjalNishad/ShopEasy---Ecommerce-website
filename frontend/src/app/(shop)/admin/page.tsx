import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Plus, Package, ShoppingCart, Users } from "lucide-react";
import { db } from "@shopeasy/backend/db";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DeleteProductButton } from "@/components/admin/delete-product-button";
import { formatPrice } from "@/lib/format";
import { ROUTES } from "@/constants/routes";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const [productCount, orderCount, userCount, products] = await Promise.all([
    db.product.count(),
    db.order.count(),
    db.user.count(),
    db.product.findMany({
      include: { category: true },
      orderBy: { createdAt: "desc" },
      take: 12,
    }),
  ]);

  const stats = [
    { label: "Products", value: productCount, icon: Package },
    { label: "Orders", value: orderCount, icon: ShoppingCart },
    { label: "Users", value: userCount, icon: Users },
  ];

  return (
    <section className="container-app py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold sm:text-3xl">Admin Dashboard</h1>
        <Button asChild>
          <Link href={`${ROUTES.admin}/products/new`}>
            <Plus className="size-4" /> Add product
          </Link>
        </Button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="flex items-center gap-4 rounded-xl border bg-card p-5">
            <span className="grid size-12 place-items-center rounded-full bg-primary/10 text-primary">
              <Icon className="size-6" />
            </span>
            <span>
              <span className="block text-2xl font-bold">{value}</span>
              <span className="block text-sm text-muted-foreground">{label}</span>
            </span>
          </div>
        ))}
      </div>

      <h2 className="mb-3 mt-10 text-lg font-bold">Products</h2>
      <div className="overflow-x-auto rounded-xl border bg-card">
        <table className="w-full text-sm">
          <thead className="border-b bg-muted/50 text-left text-muted-foreground">
            <tr>
              <th className="p-3 font-medium">Product</th>
              <th className="p-3 font-medium">Category</th>
              <th className="p-3 font-medium">Price</th>
              <th className="p-3 font-medium">Stock</th>
              <th className="p-3 font-medium sr-only">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b last:border-0">
                <td className="p-3">
                  <div className="flex items-center gap-3">
                    <div className="relative size-10 shrink-0 overflow-hidden rounded border bg-background">
                      <Image src={p.image} alt="" fill sizes="40px" className="object-contain p-1" />
                    </div>
                    <Link
                      href={ROUTES.productDetail(p.id)}
                      className="line-clamp-1 max-w-xs font-medium hover:text-primary"
                    >
                      {p.title}
                    </Link>
                  </div>
                </td>
                <td className="p-3">
                  <Badge variant="secondary" className="capitalize">{p.category.name}</Badge>
                </td>
                <td className="p-3 font-medium">{formatPrice(Number(p.price))}</td>
                <td className="p-3">{p.stock}</td>
                <td className="p-3 text-right">
                  <DeleteProductButton id={p.id} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
