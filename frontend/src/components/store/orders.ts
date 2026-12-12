import type { Product } from "@/data/products";

export type Customer = {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  payment: string;
};

export type OrderLine = { id: string; title: string; image: string; price: number; qty: number };

export type Order = {
  number: string;
  createdAt: string;
  status: string;
  lines: OrderLine[];
  subtotal?: number;
  discount?: number;
  promoCode?: string | null;
  total: number;
  customer: Customer;
};

const KEY = "sofaone-orders";

export function createOrder(lines: { product: Product; qty: number }[], customer: Customer): Order {
  return {
    number: `SO-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    status: "Placed",
    lines: lines.map(({ product, qty }) => ({
      id: product.id,
      title: product.title,
      image: product.image,
      price: product.price,
      qty,
    })),
    total: lines.reduce((sum, l) => sum + l.product.price * l.qty, 0),
    customer,
  };
}

export function getOrders(): Order[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Order[]) : [];
  } catch {
    return [];
  }
}

export function saveOrder(order: Order) {
  if (typeof window === "undefined") return;
  const orders = [order, ...getOrders()];
  window.localStorage.setItem(KEY, JSON.stringify(orders));
}

export function findOrder(number: string) {
  return getOrders().find((o) => o.number === number);
}

export function setLocalOrderStatus(number: string, status: string) {
  if (typeof window === "undefined") return;
  const next = getOrders().map((o) => (o.number === number ? { ...o, status } : o));
  window.localStorage.setItem(KEY, JSON.stringify(next));
}
