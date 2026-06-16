import { useEffect, useMemo, useState } from "react";
import type { CategoryFilter, Product } from "@/types";
import { getProducts } from "@/services/products";
import { filterByCategory, filterByQuery } from "@/utils/filter";
import { useDebounce } from "./useDebounce";
import { APP } from "@/constants/app";

/**
 * Loads the catalog once and derives a filtered view from a category + a
 * debounced search query. Preserves the original "fashion" alias semantics
 * (handled in utils/filter via the category taxonomy).
 */
export function useProductFilter() {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [query, setQuery] = useState("");

  const debouncedQuery = useDebounce(query, APP.searchDebounceMs);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(false);
    getProducts()
      .then((data) => active && setAllProducts(data))
      .catch(() => active && setError(true))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  const products = useMemo(
    () => filterByQuery(filterByCategory(allProducts, category), debouncedQuery),
    [allProducts, category, debouncedQuery],
  );

  const resetFilters = () => {
    setCategory("all");
    setQuery("");
  };

  return {
    products,
    total: allProducts.length,
    loading,
    error,
    category,
    setCategory,
    query,
    setQuery,
    resetFilters,
  };
}
