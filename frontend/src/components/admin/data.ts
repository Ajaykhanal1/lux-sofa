import { API_URL } from "@/lib/api";
import { adminApi } from "@/lib/adminApi";
import { getOrders, type Order } from "@/components/store/orders";

export const orderStatuses = ["Placed", "Confirmed", "Shipped", "Delivered", "Cancelled"];

export async function loadOrders(): Promise<Order[]> {
  const local = getOrders();
  try {
    const server = await adminApi<Order[]>("/orders");
    const map = new Map<string, Order>();
    [...local, ...server].forEach((o) => {
      if (!map.has(o.number)) map.set(o.number, o);
    });
    return [...map.values()].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  } catch {
    try {
      const res = await fetch(`${API_URL}/api/orders`);
      return res.ok ? ((await res.json()) as Order[]) : local;
    } catch {
      return local;
    }
  }
}

export type AdminCustomer = {
  name: string;
  email: string;
  phone: string;
  city: string;
  orders: number;
  spent: number;
};

export function customersFromOrders(orders: Order[]): AdminCustomer[] {
  const map = new Map<string, AdminCustomer>();
  orders.forEach((o) => {
    const key = o.customer.email.toLowerCase();
    const existing = map.get(key);
    if (existing) {
      existing.orders += 1;
      existing.spent += o.total;
    } else {
      map.set(key, {
        name: o.customer.name,
        email: o.customer.email,
        phone: o.customer.phone,
        city: o.customer.city,
        orders: 1,
        spent: o.total,
      });
    }
  });
  return [...map.values()].sort((a, b) => b.spent - a.spent);
}
