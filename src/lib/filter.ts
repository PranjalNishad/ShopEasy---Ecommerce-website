import type { CategoryFilter, Product } from "@/types";
import { getCategory } from "@/constants/categories";

/** Filter products by category, preserving the synthetic "all"/"fashion" buckets. */
export const filterByCategory = (
  products: Product[],
  category: CategoryFilter,
): Product[] => {
  if (category === "all") return products;
  const option = getCategory(category);
  if (!option?.matches) return products;
  return products.filter((p) => option.matches!.includes(p.category));
};

/** Filter products by a free-text query across title, description and category. */
export const filterByQuery = (products: Product[], query: string): Product[] => {
  const q = query.trim().toLowerCase();
  if (!q) return products;
  return products.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q),
  );
};

/** Truncate text to a max length, appending an ellipsis when cut. */
export const truncate = (text: string, max: number): string =>
  text.length > max ? `${text.slice(0, max).trimEnd()}…` : text;
