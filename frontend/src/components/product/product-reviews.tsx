import { getProductReviews } from "@/server/actions/review";
import { ProductRating } from "./product-rating";
import { ReviewForm } from "./review-form";

/** Reviews section: aggregate, list, and a submission form. */
export async function ProductReviews({ productId }: { productId: number }) {
  const reviews = await getProductReviews(productId);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <div>
        <h2 className="text-xl font-bold">
          Customer Reviews{" "}
          <span className="text-muted-foreground">({reviews.length})</span>
        </h2>

        {reviews.length === 0 ? (
          <p className="mt-4 text-sm text-muted-foreground">
            No reviews yet. Be the first to share your thoughts.
          </p>
        ) : (
          <ul className="mt-4 space-y-5">
            {reviews.map((r) => (
              <li key={r.id} className="border-b pb-5 last:border-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium">{r.author}</span>
                  <span className="text-xs text-muted-foreground">
                    {new Date(r.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <ProductRating value={r.rating} size={14} className="mt-1" />
                {r.comment && (
                  <p className="mt-2 text-sm text-muted-foreground">{r.comment}</p>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="lg:pt-9">
        <ReviewForm productId={productId} />
      </div>
    </div>
  );
}
