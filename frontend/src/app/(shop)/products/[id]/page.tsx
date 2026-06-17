import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { getAllProductIds, getProductById, getRelatedProducts } from "@shopeasy/backend/products";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Price } from "@/components/common/price";
import { ProductRating } from "@/components/product/product-rating";
import { ProductActions } from "@/components/product/product-actions";
import { ProductReviews } from "@/components/product/product-reviews";
import { ProductCard } from "@/components/product/product-card";
import { SITE } from "@/config/site";
import { ROUTES } from "@/constants/routes";
import { PRODUCT_DETAIL } from "@/constants/product.data";

/** Resolves perk icon names from product.data.ts to lucide components. */
const PERK_ICONS = { Truck, RotateCcw, ShieldCheck } as const;

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

/** Pre-render every product page at build time. */
export async function generateStaticParams() {
  const ids = await getAllProductIds();
  return ids.map((id) => ({ id: String(id) }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await getProductById(Number(id));
  if (!product) return { title: PRODUCT_DETAIL.notFoundTitle };
  return {
    title: product.title,
    description: product.description.slice(0, 160),
    openGraph: {
      title: product.title,
      description: product.description.slice(0, 160),
      images: [{ url: product.image }],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = await getProductById(Number(id));
  if (!product) notFound();

  const related = await getRelatedProducts(product);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: `${SITE.url}${product.image}`,
    category: product.category,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating.rate,
      reviewCount: product.rating.count,
    },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: SITE.currency,
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <section className="container-app py-10">
      <script
        type="application/ld+json"
        // Escape "<" so product fields can't break out of the <script> tag (XSS).
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <nav className="mb-6 text-sm text-muted-foreground" aria-label="Breadcrumb">
        <Link href={ROUTES.home} className="hover:text-primary">
          {PRODUCT_DETAIL.breadcrumb.home}
        </Link>
        <span className="px-2">/</span>
        <Link href={ROUTES.products} className="hover:text-primary">
          {PRODUCT_DETAIL.breadcrumb.products}
        </Link>
        <span className="px-2">/</span>
        <span className="capitalize text-foreground">{product.category}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-2xl border bg-card">
          <Image
            src={product.image}
            alt={product.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain p-8"
          />
        </div>

        <div>
          <Badge variant="secondary" className="capitalize">{product.category}</Badge>
          <h1 className="mt-3 text-2xl font-bold sm:text-3xl">{product.title}</h1>
          <ProductRating value={product.rating.rate} count={product.rating.count} className="mt-3" />
          <Price product={product} size="lg" className="mt-5" />
          <p className="mt-6 leading-relaxed text-muted-foreground">{product.description}</p>

          <div className="mt-8">
            <ProductActions product={product} />
          </div>

          <ul className="mt-8 space-y-3 border-t pt-6">
            {PRODUCT_DETAIL.perks.map(({ icon, text }) => {
              const Icon = PERK_ICONS[icon];
              return (
                <li key={text} className="flex items-center gap-3 text-sm">
                  <Icon className="size-5 text-primary" />
                  {text}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="mt-16">
        <Separator className="mb-8" />
        <ProductReviews productId={product.id} />
      </div>

      {related.length > 0 && (
        <div className="mt-16">
          <Separator className="mb-8" />
          <h2 className="mb-6 text-xl font-bold">{PRODUCT_DETAIL.relatedHeading}</h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
