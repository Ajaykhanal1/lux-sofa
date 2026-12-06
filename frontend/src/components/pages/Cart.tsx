"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import { StorePage } from "@/components/store/StorePage";
import { money, useCart } from "@/components/store/cart";

export function Cart() {
  const { lines, total, setQty, remove } = useCart();

  return (
    <StorePage>
      <div className="mx-auto max-w-[1280px] px-4 py-6 lg:px-6">
        <h1 className="font-display text-2xl font-bold">Your cart</h1>
        {lines.length === 0 ? (
          <div className="mt-6 rounded-md border border-dashed border-border py-20 text-center">
            <p className="text-sm text-muted-foreground">Your cart is empty.</p>
            <a
              href="/shop"
              className="mt-4 inline-flex h-9 items-center rounded-sm bg-brand px-5 text-xs font-semibold text-brand-foreground"
            >
              Shop furniture
            </a>
          </div>
        ) : (
          <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
            <ul className="divide-y divide-border rounded-md border border-border">
              {lines.map(({ product: p, qty }) => (
                <li
                  key={p.id}
                  className="grid grid-cols-[80px_minmax(0,1fr)_auto] gap-4 p-4 sm:grid-cols-[100px_minmax(0,1fr)_auto]"
                >
                  <a href={`/products/${p.id}`} className="overflow-hidden rounded-sm bg-tile">
                    <img src={p.image} alt={p.title} className="size-full object-cover" />
                  </a>
                  <div className="min-w-0">
                    <a
                      href={`/products/${p.id}`}
                      className="line-clamp-2 text-sm font-semibold hover:text-brand"
                    >
                      {p.title}
                    </a>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {p.category} · SKU {p.sku}
                    </p>
                    <div className="mt-3 inline-flex items-center rounded-sm border border-border">
                      <button
                        aria-label="Decrease"
                        onClick={() => setQty(p.id, qty - 1)}
                        className="p-2 hover:text-brand"
                      >
                        <Minus className="size-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs tabular-nums">{qty}</span>
                      <button
                        aria-label="Increase"
                        onClick={() => setQty(p.id, qty + 1)}
                        className="p-2 hover:text-brand"
                      >
                        <Plus className="size-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <span className="text-sm font-bold">{money(p.price * qty)}</span>
                    <button
                      onClick={() => remove(p.id)}
                      aria-label={`Remove ${p.title}`}
                      className="text-muted-foreground hover:text-sale"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <aside className="h-fit rounded-md border border-border p-4">
              <h2 className="font-display text-base font-semibold">Order summary</h2>
              <div className="mt-4 flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold">{money(total)}</span>
              </div>
              <div className="mt-2 flex justify-between text-sm">
                <span className="text-muted-foreground">Delivery</span>
                <span>Confirmed at checkout</span>
              </div>
              <div className="mt-4 flex justify-between border-t border-border pt-4 text-base font-bold">
                <span>Total</span>
                <span>{money(total)}</span>
              </div>
              <a
                href="/checkout"
                className="mt-5 flex h-11 items-center justify-center rounded-sm bg-brand text-sm font-semibold text-brand-foreground transition hover:opacity-90"
              >
                Proceed to checkout
              </a>
              <a
                href="/shop"
                className="mt-3 block text-center text-xs font-semibold text-brand underline"
              >
                Continue shopping
              </a>
            </aside>
          </div>
        )}
      </div>
    </StorePage>
  );
}
