import "server-only";
import type { Prisma } from "@prisma/client";
import { db } from "@/server/db";
import type { CategoryFilter, Product, ProductCategory } from "@/types";
import { getCategory } from "@/constants/categories";

/**
 * Server-side product data access (Prisma/Postgres). Signatures match the
 * Stage-A JSON version so RSC callers are unchanged.
 */
type ProductWithCategory = Prisma.ProductGetPayload<{
  include: { category: true };
}>;

/** Map a Prisma product (Decimal price, relation) to the app Product shape. */
function toProduct(p: ProductWithCategory): Product {
  return {
    id: p.id,
    title: p.title,
    price: Number(p.price),
    description: p.description,
    category: p.category.name as ProductCategory,
    image: p.image,
    rating: { rate: p.rating, count: p.ratingCount },
  };
}

export interface ProductQuery {
  category?: CategoryFilter;
  q?: string;
}

export async function getProducts(query: ProductQuery = {}): Promise<Product[]> {
  const { category = "all", q = "" } = query;

  const where: Prisma.ProductWhereInput = {};

  const option = getCategory(category);
  if (option?.matches) {
    where.category = { name: { in: option.matches } };
  }

  const term = q.trim();
  if (term) {
    where.OR = [
      { title: { contains: term, mode: "insensitive" } },
      { description: { contains: term, mode: "insensitive" } },
      { category: { name: { contains: term, mode: "insensitive" } } },
    ];
  }

  const products = await db.product.findMany({
    where,
    include: { category: true },
    orderBy: { id: "asc" },
  });
  return products.map(toProduct);
}

export async function getProductById(id: number): Promise<Product | null> {
  if (!Number.isInteger(id)) return null;
  const product = await db.product.findUnique({
    where: { id },
    include: { category: true },
  });
  return product ? toProduct(product) : null;
}

export async function getRelatedProducts(
  product: Product,
  limit = 4,
): Promise<Product[]> {
  const products = await db.product.findMany({
    where: {
      category: { name: product.category },
      id: { not: product.id },
    },
    include: { category: true },
    take: limit,
  });
  return products.map(toProduct);
}

/** All product ids — used by generateStaticParams + sitemap. */
export async function getAllProductIds(): Promise<number[]> {
  const rows = await db.product.findMany({
    select: { id: true },
    orderBy: { id: "asc" },
  });
  return rows.map((r) => r.id);
}
