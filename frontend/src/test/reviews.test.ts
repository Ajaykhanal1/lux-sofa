import { describe, expect, it } from "vitest";
import { products } from "@/data/products";
import { addReview, getReviews } from "@/components/store/reviews";

const product = products[0]!;

describe("reviews", () => {
  it("saves a review for the product it belongs to", async () => {
    window.localStorage.clear();

    const saved = await addReview({
      productId: product.id,
      name: "Test Buyer",
      email: "buyer@example.com",
      rating: 4,
      comment: "Comfortable and well made.",
    });

    expect(saved.createdAt).toBeTruthy();
    expect(getReviews(product.id)).toEqual([saved]);
    expect(getReviews("another-product")).toEqual([]);
  });
});
