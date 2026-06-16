import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import type { Product } from "@/types";
import { getProductById } from "@/services/products";
import {
  Badge,
  Button,
  Icon,
  Rating,
  Skeleton,
  ErrorState,
} from "@/components/ui";
import { useCart } from "@/context/cart";
import { formatPrice } from "@/utils/format";
import { getPricing } from "@/utils/pricing";
import { ROUTES } from "@/constants/routes";

const PERKS = [
  { icon: "truck", text: "Free shipping on this item" },
  { icon: "refresh", text: "30-day easy returns" },
  { icon: "shield", text: "Secure, encrypted checkout" },
] as const;

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const numericId = Number(id);
    if (!Number.isFinite(numericId)) {
      setNotFound(true);
      setLoading(false);
      return;
    }
    let active = true;
    setLoading(true);
    getProductById(numericId)
      .then((p) => {
        if (!active) return;
        if (p) setProduct(p);
        else setNotFound(true);
      })
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) return <ProductDetailSkeleton />;

  if (notFound || !product) {
    return (
      <div className="container-app py-16">
        <ErrorState
          title="Product not found"
          description="The product you're looking for doesn't exist or has been removed."
          onRetry={() => navigate(ROUTES.home)}
        />
      </div>
    );
  }

  const pricing = getPricing(product);

  return (
    <section className="container-app py-10">
      <nav className="mb-6 text-sm text-muted" aria-label="Breadcrumb">
        <Link to={ROUTES.home} className="hover:text-primary">
          Home
        </Link>
        <span className="px-2">/</span>
        <span className="capitalize">{product.category}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="flex items-center justify-center rounded-2xl border border-line bg-surface p-8">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-[420px] w-full object-contain"
          />
        </div>

        <div>
          <Badge tone="neutral">{product.category}</Badge>
          <h1 className="mt-3 text-2xl font-bold text-content sm:text-3xl">
            {product.title}
          </h1>
          <Rating
            value={product.rating.rate}
            count={product.rating.count}
            className="mt-3"
          />

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-content">
              {formatPrice(pricing.current)}
            </span>
            <span className="text-lg text-muted line-through">
              {formatPrice(pricing.original)}
            </span>
            <Badge tone="danger">-{pricing.discountPercent}%</Badge>
          </div>
          <p className="mt-1 text-sm font-medium text-success">
            You save {formatPrice(pricing.saved)}
          </p>

          <p className="mt-6 leading-relaxed text-muted">
            {product.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              className="sm:flex-1"
              onClick={() => addToCart(product)}
              leftIcon={<Icon name="cart" size={18} />}
            >
              Add to Cart
            </Button>
            <Button
              size="lg"
              variant="secondary"
              onClick={() => {
                addToCart(product);
                navigate(ROUTES.cart);
              }}
            >
              Buy Now
            </Button>
          </div>

          <ul className="mt-8 space-y-3 border-t border-line pt-6">
            {PERKS.map((p) => (
              <li key={p.text} className="flex items-center gap-3 text-sm text-content">
                <span className="text-primary">
                  <Icon name={p.icon} size={20} />
                </span>
                {p.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ProductDetailSkeleton() {
  return (
    <section className="container-app py-10">
      <Skeleton height={16} width={160} className="mb-6" />
      <div className="grid gap-10 lg:grid-cols-2">
        <Skeleton className="aspect-square w-full" rounded="lg" />
        <div className="space-y-4">
          <Skeleton height={24} width="40%" />
          <Skeleton height={32} width="80%" />
          <Skeleton height={20} width="50%" />
          <Skeleton height={40} width="60%" />
          <Skeleton height={80} width="100%" />
          <div className="flex gap-3 pt-4">
            <Skeleton height={48} className="flex-1" rounded="lg" />
            <Skeleton height={48} className="flex-1" rounded="lg" />
          </div>
        </div>
      </div>
    </section>
  );
}
