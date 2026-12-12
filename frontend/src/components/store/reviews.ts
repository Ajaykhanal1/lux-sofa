import { API_URL } from "@/lib/api";

export type Review = {
  id: string;
  productId: string;
  name: string;
  email: string;
  rating: number;
  comment: string;
  createdAt: string;
};
export type NewReview = Omit<Review, "id" | "createdAt">;

const KEY = "sofaone-reviews";

function allReviews(): Review[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Review[]) : [];
  } catch {
    return [];
  }
}

function saveLocal(reviews: Review[]) {
  window.localStorage.setItem(KEY, JSON.stringify(reviews));
}

export async function fetchReviews(): Promise<Review[]> {
  try {
    const res = await fetch(`${API_URL}/api/reviews`);
    if (!res.ok) throw new Error("Reviews request failed");
    return (await res.json()) as Review[];
  } catch {
    return allReviews();
  }
}

export function getReviews(productId: string) {
  return allReviews().filter((r) => r.productId === productId);
}

export async function addReview(review: NewReview): Promise<Review> {
  const saved: Review = {
    ...review,
    id: `r-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
  };
  saveLocal([saved, ...allReviews()]);
  try {
    const res = await fetch(`${API_URL}/api/reviews`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(saved),
    });
    if (res.ok) return (await res.json()) as Review;
  } catch {
    // offline: review stays in this browser
  }
  return saved;
}
