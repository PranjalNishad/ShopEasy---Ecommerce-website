import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/home/hero";
import { ProductGrid } from "@/components/product/product-grid";
import { Button } from "@/components/ui/button";
import { getProducts } from "@shopeasy/backend/products";
import { ROUTES } from "@/constants/routes";

export default async function HomePage() {
  const products = await getProducts();
  const featured = products.slice(0, 8);

  return (
    <>
      <Hero />
      <section className="container-app py-14" aria-labelledby="featured-heading">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 id="featured-heading" className="text-2xl font-bold sm:text-3xl">
              Featured Products
            </h2>
            <p className="mt-1 text-muted-foreground">
              Handpicked deals at great prices
            </p>
          </div>
          <Button asChild variant="ghost" className="hidden shrink-0 sm:inline-flex">
            <Link href={ROUTES.products}>
              View all <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
        <ProductGrid products={featured} />
        <div className="mt-8 text-center sm:hidden">
          <Button asChild variant="outline">
            <Link href={ROUTES.products}>View all products</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
