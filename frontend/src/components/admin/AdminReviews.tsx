"use client";

import { useEffect, useState } from "react";
import { Check, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { adminApi } from "@/lib/adminApi";
import type { Review } from "@/components/store/reviews";
import { products } from "@/data/products";

const filters = ["all", "approved", "pending", "rejected"];
type Counts = { total: number; approved: number; pending: number; rejected: number };

export function AdminReviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [counts, setCounts] = useState<Counts | null>(null);
  const [filter, setFilter] = useState("all");

  const load = () => {
    adminApi<Review[]>(`/reviews${filter === "all" ? "" : `?status=${filter}`}`)
      .then(setReviews)
      .catch((e: Error) => toast.error(e.message));
    adminApi<Counts>("/reviews/counts")
      .then(setCounts)
      .catch(() => setCounts(null));
  };

  useEffect(load, [filter]);

  const action = async (review: Review, verb: "approve" | "reject" | "delete") => {
    try {
      await adminApi(
        verb === "delete"
          ? `/reviews/${encodeURIComponent(review.id)}`
          : `/reviews/${encodeURIComponent(review.id)}/${verb}`,
        { method: verb === "delete" ? "DELETE" : "PUT" },
      );
      toast.success(`Review ${verb === "delete" ? "deleted" : verb + "d"}`);
      load();
    } catch (e) {
      toast.error((e as Error).message);
    }
  };

  return (
    <div className="grid gap-4">
      <div>
        <h2 className="font-display text-xl font-bold">Reviews</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Approve, reject or remove customer reviews.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`rounded-sm border px-3 py-1.5 text-xs font-semibold capitalize transition ${
              filter === f
                ? "border-brand bg-brand text-brand-foreground"
                : "border-border bg-background hover:border-brand"
            }`}
          >
            {f} {counts ? `(${f === "all" ? counts.total : counts[f as keyof Counts]})` : ""}
          </button>
        ))}
      </div>

      <div className="grid gap-3">
        {reviews.map((r) => (
          <article key={r.id} className="rounded-md border border-border bg-background p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold">
                  {r.name} <span className="font-normal text-muted-foreground">· {r.rating}/5</span>
                </p>
                <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                  {products.find((p) => p.id === r.productId)?.title ?? r.productId} ·{" "}
                  {new Date(r.createdAt).toLocaleDateString()}
                  {"status" in r
                    ? ` · ${String((r as Review & { status?: string }).status || "approved")}`
                    : ""}
                </p>
              </div>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => void action(r, "approve")}
                  aria-label={`Approve review by ${r.name}`}
                  className="inline-flex size-8 items-center justify-center rounded-sm border border-border text-muted-foreground transition hover:border-success hover:text-success"
                >
                  <Check className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => void action(r, "reject")}
                  aria-label={`Reject review by ${r.name}`}
                  className="inline-flex size-8 items-center justify-center rounded-sm border border-border text-muted-foreground transition hover:border-sale hover:text-sale"
                >
                  <X className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => void action(r, "delete")}
                  aria-label={`Delete review by ${r.name}`}
                  className="inline-flex size-8 items-center justify-center rounded-sm border border-border text-muted-foreground transition hover:border-sale hover:text-sale"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">{r.comment}</p>
          </article>
        ))}
        {!reviews.length && (
          <p className="rounded-md border border-dashed border-border bg-background py-16 text-center text-sm text-muted-foreground">
            No reviews in this filter.
          </p>
        )}
      </div>
    </div>
  );
}
