import type { Metadata } from "next";
import { ProductGrid } from "@/components/product/product-grid";
import { CategoryFilterBar } from "@/components/product/category-filter";
import { Badge } from "@/components/ui/badge";
import { getProducts } from "@shopeasy/backend/products";
import { CATEGORIES, getCategory } from "@shopeasy/backend/categories";
import type { CategoryFilter } from "@shopeasy/backend/types";
import { PRODUCTS } from "@/constants/products.data";

export const metadata: Metadata = {
  title: PRODUCTS.metaTitle,
  description: PRODUCTS.metaDescription,
};

const VALID = new Set(CATEGORIES.map((c) => c.value));

interface ProductsPageProps {
  searchParams: Promise<{ category?: string; q?: string }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const { category: rawCategory, q = "" } = await searchParams;
  const category: CategoryFilter = VALID.has(rawCategory as CategoryFilter)
    ? (rawCategory as CategoryFilter)
    : "all";

  const products = await getProducts({ category, q });
  const activeLabel = getCategory(category)?.label ?? PRODUCTS.fallbackLabel;
  const heading = q ? `Results for “${q}”` : activeLabel;

  return (
    <section className="container-app py-10">
      <header className="mb-6">
        <h1 className="text-2xl font-bold sm:text-3xl">{heading}</h1>
        <p className="mt-1 text-muted-foreground">
          {q
            ? PRODUCTS.matchingSubheading
            : `${PRODUCTS.exploreSubheadingPrefix} ${activeLabel.toLowerCase()}`}
        </p>
      </header>

      <CategoryFilterBar active={category} />

      <div className="my-6">
        <Badge variant="secondary">
          {products.length}{" "}
          {products.length === 1
            ? PRODUCTS.countLabel.singular
            : PRODUCTS.countLabel.plural}
        </Badge>
      </div>

      <ProductGrid products={products} />
    </section>
  );
}
