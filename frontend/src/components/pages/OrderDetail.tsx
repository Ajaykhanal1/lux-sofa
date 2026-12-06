"use client";

import { useEffect, useState } from "react";
import { XCircle } from "lucide-react";
import { toast } from "sonner";
import { StorePage } from "@/components/store/StorePage";
import { money } from "@/components/store/cart";
import { findOrder, setLocalOrderStatus, type Order } from "@/components/store/orders";
import { API_URL } from "@/lib/api";

export function OrderDetail({ orderNumber }: { orderNumber: string }) {
  const [order, setOrder] = useState<Order | null | undefined>(undefined);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/api/orders/${encodeURIComponent(orderNumber)}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data: Order) => setOrder(data))
      .catch(() => setOrder(findOrder(orderNumber) ?? null));
  }, [orderNumber]);

  const cancel = async () => {
    if (!order || !window.confirm(`Cancel order ${order.number}?`)) return;
    setCancelling(true);
    let synced = true;
    try {
      const res = await fetch(`${API_URL}/api/orders/${encodeURIComponent(order.number)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "Cancelled" }),
      });
      if (!res.ok) throw new Error("Cancel failed");
    } catch {
      synced = false;
    }
    setLocalOrderStatus(order.number, "Cancelled");
    setOrder({ ...order, status: "Cancelled" });
    setCancelling(false);
    toast.success(synced ? "Order cancelled" : "Order cancelled in this browser only");
  };

  return (
    <StorePage>
      <div className="mx-auto max-w-[1280px] px-4 py-6 lg:px-6">
        {order === undefined ? (
          <p className="py-20 text-center text-sm text-muted-foreground">Loading order…</p>
        ) : !order ? (
          <div className="rounded-md border border-dashed border-border py-20 text-center">
            <p className="text-sm text-muted-foreground">
              Order {orderNumber} was not found in this browser.
            </p>
            <a
              href="/orders"
              className="mt-4 inline-flex h-9 items-center rounded-sm bg-brand px-5 text-xs font-semibold text-brand-foreground"
            >
              View orders
            </a>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  Order confirmed
                </p>
                <h1 className="mt-1 font-display text-2xl font-bold">{order.number}</h1>
                <p className="mt-1 text-xs text-muted-foreground">
                  Placed {new Date(order.createdAt).toLocaleString()} · {order.status}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="/shop"
                  className="inline-flex h-9 items-center justify-center rounded-sm border border-border px-4 text-xs font-semibold transition hover:border-brand hover:text-brand"
                >
                  Continue shopping
                </a>
                {order.status === "Placed" && (
                  <button
                    type="button"
                    disabled={cancelling}
                    onClick={() => void cancel()}
                    className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-sale px-4 text-xs font-semibold text-sale transition hover:bg-sale/5 disabled:opacity-50"
                  >
                    <XCircle className="size-4" />
                    {cancelling ? "Cancelling…" : "Cancel order"}
                  </button>
                )}
              </div>
            </div>

            <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
              <div className="rounded-md border border-border p-4">
                <h2 className="font-display text-base font-semibold">Items</h2>
                <ul className="mt-3 divide-y divide-border">
                  {order.lines.map((l) => (
                    <li key={l.id} className="flex items-center gap-3 py-3">
                      <img
                        src={l.image}
                        alt=""
                        className="size-16 rounded-sm bg-tile object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <a
                          href={`/products/${l.id}`}
                          className="line-clamp-2 text-sm font-semibold hover:text-brand"
                        >
                          {l.title}
                        </a>
                        <p className="text-xs text-muted-foreground">Qty {l.qty}</p>
                      </div>
                      <span className="text-sm font-bold">{money(l.price * l.qty)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <aside className="grid h-fit gap-4">
                <div className="rounded-md border border-border p-4">
                  <h2 className="font-display text-base font-semibold">Delivery</h2>
                  <p className="mt-3 text-xs text-muted-foreground">{order.customer.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{order.customer.phone}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{order.customer.email}</p>
                  <p className="mt-2 text-xs">
                    {order.customer.address}, {order.customer.city}
                  </p>
                  <p className="mt-2 text-xs font-semibold">{order.customer.payment}</p>
                </div>
                <div className="rounded-md border border-border p-4">
                  {order.subtotal !== undefined && (
                    <div className="mb-3 grid gap-2 border-b border-border pb-3 text-xs">
                      <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>{money(order.subtotal)}</span>
                      </div>
                      {!!order.discount && (
                        <div className="flex justify-between text-emerald-700">
                          <span>Promo {order.promoCode}</span>
                          <span>−{money(order.discount)}</span>
                        </div>
                      )}
                    </div>
                  )}
                  <div className="flex justify-between text-base font-bold">
                    <span>Total</span>
                    <span>{money(order.total)}</span>
                  </div>
                  <p className="mt-2 text-[11px] text-muted-foreground">
                    Our team will contact you to confirm delivery.
                  </p>
                </div>
              </aside>
            </div>
          </>
        )}
      </div>
    </StorePage>
  );
}
