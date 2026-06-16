"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { submitReview } from "@/server/actions/review";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";

/** Star-rating + comment form. Requires an authenticated session. */
export function ReviewForm({ productId }: { productId: number }) {
  const { status } = useSession();
  const router = useRouter();
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [pending, setPending] = useState(false);

  if (status !== "authenticated") {
    return (
      <p className="rounded-lg border bg-muted/40 p-4 text-sm text-muted-foreground">
        <Link
          href={`${ROUTES.login}?callbackUrl=${ROUTES.productDetail(productId)}`}
          className="font-medium text-primary hover:underline"
        >
          Sign in
        </Link>{" "}
        to write a review.
      </p>
    );
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating < 1) {
      toast.error("Please select a star rating");
      return;
    }
    setPending(true);
    try {
      const res = await submitReview({ productId, rating, comment });
      if (res.error) {
        toast.error(res.error);
        return;
      }
      toast.success("Thanks for your review!");
      setComment("");
      setRating(0);
      router.refresh();
    } finally {
      setPending(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="rounded-xl border bg-card p-5">
      <p className="font-semibold">Write a review</p>
      <div className="mt-3 flex gap-1" role="radiogroup" aria-label="Rating">
        {Array.from({ length: 5 }).map((_, i) => {
          const v = i + 1;
          return (
            <button
              key={v}
              type="button"
              role="radio"
              aria-checked={rating === v}
              aria-label={`${v} star${v > 1 ? "s" : ""}`}
              onMouseEnter={() => setHover(v)}
              onMouseLeave={() => setHover(0)}
              onClick={() => setRating(v)}
            >
              <Star
                className={cn(
                  "size-7 transition-colors",
                  (hover || rating) >= v
                    ? "fill-amber-400 text-amber-400"
                    : "fill-muted text-muted-foreground/30",
                )}
              />
            </button>
          );
        })}
      </div>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        rows={3}
        maxLength={1000}
        placeholder="Share your experience (optional)"
        className="mt-3 w-full rounded-lg border bg-background p-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
      <Button type="submit" className="mt-3" disabled={pending}>
        {pending ? "Submitting…" : "Submit review"}
      </Button>
    </form>
  );
}
