"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { adminApi } from "@/lib/adminApi";
import { money } from "@/components/store/cart";
import type { Order } from "@/components/store/orders";
import { orderStatuses } from "./data";

export function AdminOrderDetail({ number }: { number: string }) {
  const [order, setOrder] = useState<Order | null>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    adminApi<Order>(`/orders/${encodeURIComponent(number)}`)
      .then(setOrder)
      .catch(() => setMissing(true));
  }, [number]);

  const changeStatus = async (status: string) => {
    if (!order) return;
    try {
      const updated = await adminApi<Order>(`/orders/${encodeURIComponent(number)}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      setOrder(updated);
      toast.success(`Order marked ${status}`);
    } catch (e) {
      toast.error((e as Error).message);
    }
  };

  if (missing) {
    return (
      <p className="rounded-md border border-border bg-background p-10 text-center text-sm text-muted-foreground">
        Order not found.{" "}
        <Link href="/admin/orders" className="text-brand underline">
          Back to orders
        </Link>
      </p>
    );
  }

  if (!order) return <p className="text-sm text-muted-foreground">Loading order…</p>;

  const subtotal =
    order.subtotal ?? order.lines.reduce((sum, line) => sum + line.price * line.qty, 0);

  return (
    <div className="grid gap-5">
      <Link
        href="/admin/orders"
        className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
      >
        <ArrowLeft className="size-4" /> Back to orders
      </Link>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold">{order.number}</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Placed {new Date(order.createdAt).toLocaleString()}
          </p>
        </div>
        <select
          aria-label="Order status"
          value={order.status}
          onChange={(e) => void changeStatus(e.target.value)}
          className="h-9 rounded-sm border border-border bg-background px-3 text-xs outline-hidden focus:border-brand"
        >
          {orderStatuses.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-md border border-border bg-background p-4">
          <h3 className="font-display text-base font-semibold">Customer</h3>
          <dl className="mt-3 grid grid-cols-2 gap-3 text-xs">
            <div>
              <dt className="text-muted-foreground">Name</dt>
              <dd className="font-semibold">{order.customer.name}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Phone</dt>
              <dd className="font-semibold">{order.customer.phone}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-muted-foreground">Email</dt>
              <dd className="font-semibold">{order.customer.email}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-muted-foreground">Address</dt>
              <dd className="font-semibold">
                {order.customer.address}, {order.customer.city}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Payment</dt>
              <dd className="font-semibold">{order.customer.payment}</dd>
            </div>
          </dl>
        </section>

        <section className="rounded-md border border-border bg-background p-4">
          <h3 className="font-display text-base font-semibold">Items</h3>
          <ul className="mt-3 divide-y divide-border">
            {order.lines.map((line) => (
              <li key={line.id} className="flex items-center gap-3 py-2">
                <img src={line.image} alt="" className="size-10 rounded-sm bg-muted object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold">{line.title}</p>
                  <p className="text-[11px] text-muted-foreground">
                    Qty {line.qty} × {money(line.price)}
                  </p>
                </div>
                <p className="text-xs font-bold">{money(line.price * line.qty)}</p>
              </li>
            ))}
          </ul>
          <dl className="mt-3 grid gap-2 border-t border-border pt-3 text-xs">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Subtotal</dt>
              <dd>{money(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Promo code</dt>
              <dd className="font-medium">{order.promoCode || "Not used"}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Discount</dt>
              <dd>{money(order.discount ?? 0)}</dd>
            </div>
            <div className="flex justify-between border-t border-border pt-2 text-sm font-bold">
              <dt>Total</dt>
              <dd>{money(order.total)}</dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  );
}
