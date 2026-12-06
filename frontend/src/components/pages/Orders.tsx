"use client";

import { useEffect, useState } from "react";
import { StorePage } from "@/components/store/StorePage";
import { money } from "@/components/store/cart";
import { getOrders, type Order } from "@/components/store/orders";
import { API_URL } from "@/lib/api";

export function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    fetch(`${API_URL}/api/orders`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data: Order[]) => setOrders(data.length ? data : getOrders()))
      .catch(() => setOrders(getOrders()));
  }, []);

  return (
    <StorePage>
      <div className="mx-auto max-w-[1280px] px-4 py-6 lg:px-6">
        <h1 className="font-display text-2xl font-bold">Your orders</h1>
        <p className="mt-1 text-xs text-muted-foreground">
          Orders placed in this browser are saved here.
        </p>
        {orders.length === 0 ? (
          <div className="mt-6 rounded-md border border-dashed border-border py-20 text-center">
            <p className="text-sm text-muted-foreground">No orders yet.</p>
            <a
              href="/shop"
              className="mt-4 inline-flex h-9 items-center rounded-sm bg-brand px-5 text-xs font-semibold text-brand-foreground"
            >
              Shop furniture
            </a>
          </div>
        ) : (
          <div className="mt-5 grid gap-3">
            {orders.map((o) => (
              <a
                key={o.number}
                href={`/orders/${o.number}`}
                className="grid gap-2 rounded-md border border-border p-4 transition hover:border-brand sm:grid-cols-[1fr_auto_auto_auto] sm:items-center"
              >
                <div>
                  <p className="text-sm font-semibold">{o.number}</p>
                  <p className="text-[11px] text-muted-foreground">
                    {new Date(o.createdAt).toLocaleString()} · {o.lines.length} item(s)
                  </p>
                </div>
                <p className="text-xs text-muted-foreground">{o.customer.name}</p>
                <p className="text-sm font-bold">{money(o.total)}</p>
                <span className="w-fit rounded-sm bg-success/10 px-2 py-1 text-[11px] font-semibold text-success">
                  {o.status}
                </span>
              </a>
            ))}
          </div>
        )}
      </div>
    </StorePage>
  );
}
