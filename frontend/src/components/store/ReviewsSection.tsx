"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "./auth";
import { addReview, fetchReviews, type Review } from "./reviews";

const stars = [1, 2, 3, 4, 5];

export function Reviews({ productId }: { productId: string }) {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [rating, setRating] = useState(5);
  const [preview, setPreview] = useState(0);
  const [comment, setComment] = useState("");

  useEffect(() => {
    void fetchReviews().then((rs) => setReviews(rs.filter((r) => r.productId === productId)));
  }, [productId]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!comment.trim()) {
      toast.error("Please write a review");
      return;
    }
    const review = await addReview({
      productId,
      name: user.name,
      email: user.email,
      rating,
      comment: comment.trim(),
    });
    setReviews((rs) => [review, ...rs]);
    setComment("");
    setRating(5);
    toast.success("Thanks for your review");
  };

  const average = reviews.length
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : null;

  return (
    <section className="mt-12" aria-label="Customer reviews">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h2 className="font-display text-xl font-bold">Customer reviews</h2>
        {average && (
          <p className="text-xs text-muted-foreground">
            {average} out of 5 · {reviews.length} review{reviews.length === 1 ? "" : "s"}
          </p>
        )}
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
        {user ? (
          <form
            onSubmit={(e) => void submit(e)}
            className="h-fit rounded-md border border-border p-4"
          >
            <h3 className="font-display text-base font-semibold">Write a review</h3>
            <p className="mt-1 text-[11px] text-muted-foreground">Reviewing as {user.name}</p>
            <div className="mt-3 flex gap-1">
              {stars.map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setRating(n)}
                  onMouseEnter={() => setPreview(n)}
                  onMouseLeave={() => setPreview(0)}
                  aria-label={`${n} star${n > 1 ? "s" : ""}`}
                  aria-pressed={rating === n}
                  className="transition hover:scale-110"
                >
                  <Star
                    className={`size-6 ${n <= (preview || rating) ? "fill-sale text-sale" : "text-muted-foreground"}`}
                  />
                </button>
              ))}
            </div>
            <label className="mt-3 grid gap-1 text-xs font-semibold">
              Your review
              <textarea
                required
                rows={4}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Tell others what you think of this piece…"
                className="rounded-sm border border-border bg-background p-3 text-sm outline-hidden focus:border-brand"
              />
            </label>
            <button
              type="submit"
              className="mt-3 h-10 w-full rounded-sm bg-brand text-xs font-semibold text-brand-foreground transition hover:opacity-90"
            >
              Submit review
            </button>
          </form>
        ) : (
          <div className="h-fit rounded-md border border-dashed border-border p-6 text-center">
            <p className="text-sm text-muted-foreground">Sign in to write a review.</p>
            <a
              href="/login"
              className="mt-3 inline-flex h-9 items-center rounded-sm bg-brand px-5 text-xs font-semibold text-brand-foreground"
            >
              Sign in to review
            </a>
          </div>
        )}

        <div className="grid h-fit gap-3">
          {reviews.length ? (
            reviews.map((r) => (
              <article key={r.id} className="rounded-md border border-border p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold">{r.name}</p>
                  <p className="text-[11px] text-muted-foreground">
                    {new Date(r.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="mt-1 flex gap-0.5" aria-label={`${r.rating} out of 5 stars`}>
                  {stars.map((n) => (
                    <Star
                      key={n}
                      className={`size-3.5 ${n <= r.rating ? "fill-sale text-sale" : "text-muted-foreground"}`}
                    />
                  ))}
                </div>
                <p className="mt-2 text-xs text-muted-foreground">{r.comment}</p>
              </article>
            ))
          ) : (
            <p className="rounded-md border border-dashed border-border py-10 text-center text-sm text-muted-foreground">
              No reviews yet. Be the first to review this piece.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
