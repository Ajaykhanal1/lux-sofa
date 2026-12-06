import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AuthProvider, useAuth } from "@/components/store/auth";
import { CartProvider, useCart } from "@/components/store/cart";
import { products } from "@/data/products";

vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));

function Probe() {
  const { login } = useAuth();
  const { add, count } = useCart();
  return (
    <div>
      <span data-testid="count">{count}</span>
      <button onClick={() => login({ name: "Ram", email: "ram@example.com" })}>in</button>
      <button onClick={() => add(products[0])}>add</button>
    </div>
  );
}

describe("cart auth gate", () => {
  it("only adds items for signed in users", () => {
    window.localStorage.clear();
    vi.stubGlobal("location", { ...window.location, href: "/" });
    render(
      <AuthProvider>
        <CartProvider>
          <Probe />
        </CartProvider>
      </AuthProvider>,
    );

    fireEvent.click(screen.getByText("add"));
    expect(screen.getByTestId("count")).toHaveTextContent("0");

    fireEvent.click(screen.getByText("in"));
    fireEvent.click(screen.getByText("add"));
    expect(screen.getByTestId("count")).toHaveTextContent("1");
    vi.unstubAllGlobals();
  });
});
