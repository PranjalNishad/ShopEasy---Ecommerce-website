import "server-only";
import productsData from "@/data/products.json";
import type { CategoryFilter, Product } from "@/types";
import { filterByCategory, filterByQuery } from "@/lib/filter";

/**
 * Server-side product data access. Backed by static JSON in Stage A; in Stage B
 * the bodies are swapped to Prisma queries while these signatures stay stable,
 * so callers (RSC pages) never change.
 */
const products = productsData as Product[];

export interface ProductQuery {
  category?: CategoryFilter;
  q?: string;
}

export async function getProducts(query: ProductQuery = {}): Promise<Product[]> {
  const { category = "all", q = "" } = query;
  return filterByQuery(filterByCategory(products, category), q);
}

export async function getProductById(id: number): Promise<Product | null> {
  return products.find((p) => p.id === id) ?? null;
}

export async function getRelatedProducts(
  product: Product,
  limit = 4,
): Promise<Product[]> {
  return products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, limit);
}

/** All product ids — used by generateStaticParams. */
export function getAllProductIds(): number[] {
  return products.map((p) => p.id);
}
