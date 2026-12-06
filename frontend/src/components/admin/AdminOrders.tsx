"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { adminApi } from "@/lib/adminApi";
import { money } from "@/components/store/cart";
import { setLocalOrderStatus, type Order } from "@/components/store/orders";
import { loadOrders, orderStatuses } from "./data";

const input =
  "h-9 rounded-sm border border-border bg-background px-2.5 text-xs outline-hidden focus:border-brand";

export function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [page, setPage] = useState(0);

  const load = () => {
    void loadOrders().then(setOrders);
  };

  useEffect(load, []);

  const changeStatus = async (order: Order, next: string) => {
    setOrders((os) => os.map((o) => (o.number === order.number ? { ...o, status: next } : o)));
    setLocalOrderStatus(order.number, next);
    try {
      await adminApi(`/orders/${encodeURIComponent(order.number)}`, {
        method: "PATCH",
        body: JSON.stringify({ status: next }),
      });
      toast.success(`${order.number} marked ${next}`);
    } catch {
      toast.error("Status saved in this browser only");
    }
  };

  const remove = async (order: Order) => {
    if (!window.confirm(`Delete order ${order.number}?`)) return;
    try {
      await adminApi(`/orders/${encodeURIComponent(order.number)}`, { method: "DELETE" });
      setLocalOrderStatus(order.number, "Deleted");
      toast.success("Order deleted");
      load();
    } catch (e) {
      toast.error((e as Error).message);
    }
  };

  const q = query.trim().toLowerCase();
  const list = orders.filter((o) => {
    const inQuery =
      !q ||
      `${o.number} ${o.customer?.name} ${o.customer?.email} ${o.customer?.phone}`
        .toLowerCase()
        .includes(q);
    const inStatus = !status || o.status === status;
    const date = o.createdAt.slice(0, 10);
    return inQuery && inStatus && (!from || date >= from) && (!to || date <= to);
  });
  const pageCount = Math.max(1, Math.ceil(list.length / 20));
  const current = Math.min(page, pageCount - 1);
  const visible = list.slice(current * 20, (current + 1) * 20);

  return (
    <div className="grid gap-4">
      <div>
        <h2 className="font-display text-xl font-bold">Orders</h2>
        <p className="mt-1 text-xs text-muted-foreground">{list.length} orders.</p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <input
          aria-label="Search orders"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(0);
          }}
          placeholder="Order ID, customer, email or phone…"
          className={`${input} w-64`}
        />
        <select
          aria-label="Filter by status"
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(0);
          }}
          className={input}
        >
          <option value="">All statuses</option>
          {orderStatuses.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <input
          type="date"
          aria-label="From date"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className={input}
        />
        <input
          type="date"
          aria-label="To date"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className={input}
        />
      </div>

      <div className="overflow-x-auto rounded-md border border-border bg-background">
        <table className="w-full min-w-[820px] text-left text-xs">
          <thead className="border-b border-border bg-muted/50 text-[10px] uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-semibold">Order</th>
              <th className="px-4 py-3 font-semibold">Customer</th>
              <th className="px-4 py-3 font-semibold">Total</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Date</th>
              <th className="px-4 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {visible.map((o) => (
              <tr key={o.number} className="hover:bg-muted/30">
                <td className="px-4 py-3 font-semibold">
                  <Link
                    href={`/admin/orders/${encodeURIComponent(o.number)}`}
                    className="text-brand hover:underline"
                  >
                    {o.number}
                  </Link>
                </td>
                <td className="px-4 py-3">
                  <p className="font-semibold">{o.customer?.name}</p>
                  <p className="text-[10px] text-muted-foreground">{o.customer?.email}</p>
                </td>
                <td className="px-4 py-3 font-semibold">{money(o.total)}</td>
                <td className="px-4 py-3">
                  <select
                    aria-label={`Status for ${o.number}`}
                    value={orderStatuses.includes(o.status) ? o.status : "Placed"}
                    onChange={(e) => void changeStatus(o, e.target.value)}
                    className="h-8 rounded-sm border border-border bg-background px-2 text-xs outline-hidden focus:border-brand"
                  >
                    {orderStatuses.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {new Date(o.createdAt).toLocaleDateString()}
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => void remove(o)}
                    aria-label={`Delete ${o.number}`}
                    className="inline-flex size-7 items-center justify-center rounded-sm border border-border text-muted-foreground transition hover:border-sale hover:text-sale"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!visible.length && (
          <p className="px-4 py-16 text-center text-sm text-muted-foreground">
            No orders match those filters.
          </p>
        )}
      </div>

      {pageCount > 1 && (
        <div className="flex items-center justify-center gap-1.5">
          <button
            type="button"
            onClick={() => setPage(current - 1)}
            disabled={current === 0}
            aria-label="Previous page"
            className="flex size-8 items-center justify-center rounded-sm border border-border bg-background transition hover:border-brand disabled:opacity-40"
          >
            ‹
          </button>
          <span className="text-xs font-semibold">
            {current + 1} / {pageCount}
          </span>
          <button
            type="button"
            onClick={() => setPage(current + 1)}
            disabled={current >= pageCount - 1}
            aria-label="Next page"
            className="flex size-8 items-center justify-center rounded-sm border border-border bg-background transition hover:border-brand disabled:opacity-40"
          >
            ›
          </button>
        </div>
      )}
    </div>
  );
}
