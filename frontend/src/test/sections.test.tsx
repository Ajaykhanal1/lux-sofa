import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AuthProvider } from "@/components/store/auth";
import { CartProvider } from "@/components/store/cart";
import { BestSellers } from "@/components/store/Sections";

vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));

const setup = (category: string) =>
  render(
    <AuthProvider>
      <CartProvider>
        <BestSellers search={{ query: "", category }} onClear={() => {}} />
      </CartProvider>
    </AuthProvider>,
  );

describe("landing category results", () => {
  it.each(["Sofa Sets", "L Shape Sofas", "Royal Collection", "Sale & Offers"])(
    "shows products for %s",
    (category) => {
      setup(category);
      expect(screen.queryByText("No products match your search.")).not.toBeInTheDocument();
      expect(screen.getByText(new RegExp(`in ${category}`))).toBeInTheDocument();
    },
  );

  it("caps the grid at four rows and paginates", () => {
    setup("Sale & Offers");
    expect(screen.getAllByRole("article")).toHaveLength(24);
    expect(screen.getByRole("navigation", { name: "Product pagination" })).toBeInTheDocument();
  });
});
