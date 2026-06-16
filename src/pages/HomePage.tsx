import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Hero } from "@/features/home/Hero";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Badge } from "@/components/ui";
import { useProductFilter } from "@/hooks/useProductFilter";
import { useCart } from "@/context/cart";
import { getCategory } from "@/constants/categories";
import { ROUTES } from "@/constants/routes";
import type { CategoryFilter } from "@/types";

/** Storefront landing page: hero + filtered product grid driven by URL params. */
export function HomePage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { products, loading, category, setCategory, query, setQuery } =
    useProductFilter();

  // Sync filter state from the URL (set by the Navbar / links).
  const urlCategory = (searchParams.get("category") ?? "all") as CategoryFilter;
  const urlQuery = searchParams.get("q") ?? "";
  useEffect(() => {
    setCategory(urlCategory);
    setQuery(urlQuery);
  }, [urlCategory, urlQuery, setCategory, setQuery]);

  const activeCategory = getCategory(category);
  const isFiltered = category !== "all" || query.trim() !== "";
  const heading = query.trim()
    ? `Results for “${query.trim()}”`
    : (activeCategory?.label ?? "All Products");

  return (
    <>
      {!isFiltered && <Hero />}

      <section className="container-app py-10" aria-labelledby="catalog-heading">
        <header className="mb-6 text-center">
          <h1 id="catalog-heading" className="text-2xl font-bold text-content sm:text-3xl">
            {heading}
          </h1>
          <p className="mt-2 text-muted">
            {category === "all" && !query
              ? "Discover amazing products at great prices"
              : `Showing ${activeCategory?.label ?? "matching"} products`}
          </p>
          {!loading && (
            <Badge tone="neutral" className="mt-4">
              {products.length}{" "}
              {products.length === 1 ? "product" : "products"} found
            </Badge>
          )}
        </header>

        <ProductGrid
          products={products}
          loading={loading}
          onAddToCart={addToCart}
          onClearFilters={
            isFiltered ? () => navigate(ROUTES.home) : undefined
          }
        />
      </section>
    </>
  );
}
