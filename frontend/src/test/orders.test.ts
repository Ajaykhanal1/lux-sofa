import { describe, expect, it } from "vitest";
import { products } from "@/data/products";
import { createOrder, findOrder, saveOrder, setLocalOrderStatus } from "@/components/store/orders";

const product = products[0]!;
const customer = {
  name: "Test Buyer",
  email: "buyer@example.com",
  phone: "9800000000",
  address: "Thamel",
  city: "Kathmandu",
  payment: "Cash on Delivery",
};

describe("orders", () => {
  it("totals lines and assigns a Lux Sofa order number", () => {
    const order = createOrder([{ product, qty: 2 }], customer);

    expect(order.number).toMatch(/^LS-/);
    expect(order.total).toBe(product.price * 2);
    expect(order.lines[0]!.title).toBe(product.title);
  });

  it("cancels a placed order locally", () => {
    window.localStorage.clear();
    const order = createOrder([{ product, qty: 1 }], customer);
    saveOrder(order);
    setLocalOrderStatus(order.number, "Cancelled");
    expect(findOrder(order.number)?.status).toBe("Cancelled");
  });
});
