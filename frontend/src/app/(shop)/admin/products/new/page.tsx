import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { db } from "@shopeasy/backend/db";
import { ProductForm } from "@/components/admin/product-form";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { NEW_PRODUCT } from "@/constants/admin.data";

export const metadata: Metadata = {
  title: NEW_PRODUCT.pageTitle,
  robots: { index: false, follow: false },
};

export default async function NewProductPage() {
  const categories = await db.category.findMany({
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });

  return (
    <section className="container-app max-w-2xl py-10">
      <Button asChild variant="ghost" size="sm" className="mb-4 -ml-2">
        <Link href={ROUTES.admin}>
          <ArrowLeft className="size-4" /> {NEW_PRODUCT.backLabel}
        </Link>
      </Button>
      <h1 className="mb-6 text-2xl font-bold sm:text-3xl">{NEW_PRODUCT.heading}</h1>
      <ProductForm categories={categories} />
    </section>
  );
}
