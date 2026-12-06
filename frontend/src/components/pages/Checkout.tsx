"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { StorePage } from "@/components/store/StorePage";
import { money, useCart } from "@/components/store/cart";
import { createOrder, saveOrder, type Customer } from "@/components/store/orders";
import { API_URL } from "@/lib/api";

const initial: Customer = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "Kathmandu",
  payment: "Cash on Delivery",
};

export function Checkout() {
  const router = useRouter();
  const { lines, total, clear } = useCart();
  const [form, setForm] = useState<Customer>(initial);
  const [promoInput, setPromoInput] = useState("");
  const [promo, setPromo] = useState<{ code: string; discount: number } | null>(null);
  const [promoError, setPromoError] = useState("");
  const [checkingPromo, setCheckingPromo] = useState(false);
  const discountedTotal = Math.max(0, total - (promo?.discount ?? 0));

  const field = (key: keyof Customer) => ({
    value: form[key],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm({ ...form, [key]: e.target.value }),
  });

  const applyPromo = async () => {
    if (!promoInput.trim()) return;
    setCheckingPromo(true);
    setPromoError("");
    try {
      const res = await fetch(`${API_URL}/api/promo-codes/validate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: promoInput, subtotal: total }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not apply promo code");
      setPromo({ code: data.code, discount: Number(data.discount) || 0 });
      setPromoInput(data.code);
    } catch (e) {
      setPromo(null);
      setPromoError((e as Error).message);
    } finally {
      setCheckingPromo(false);
    }
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!lines.length) return;
    if (promoInput.trim() && !promo) {
      setPromoError("Apply the promo code before placing your order.");
      return;
    }
    const order = {
      ...createOrder(lines, form),
      subtotal: total,
      discount: promo?.discount ?? 0,
      promoCode: promo?.code ?? null,
      total: discountedTotal,
    };
    if (promo) {
      try {
        const res = await fetch(`${API_URL}/api/orders`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(order),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Could not place order");
      } catch (e) {
        toast.error((e as Error).message);
        return;
      }
    } else {
      void fetch(`${API_URL}/api/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order),
      }).catch(() => {
        /* local order is still saved */
      });
    }
    saveOrder(order);
    clear();
    toast.success(`Order ${order.number} placed`);
    router.push(`/orders/${order.number}`);
  };

  const input =
    "h-10 w-full rounded-sm border border-border bg-background px-3 text-sm outline-hidden focus:border-brand";
  const label = "grid gap-1 text-xs font-semibold";

  return (
    <StorePage>
      <div className="mx-auto max-w-[1280px] px-4 py-6 lg:px-6">
        <h1 className="font-display text-2xl font-bold">Checkout</h1>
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
          <form onSubmit={submit} className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
            <div className="grid gap-4 rounded-md border border-border p-4">
              <h2 className="font-display text-base font-semibold">Delivery details</h2>
              <label className={label}>
                Full name
                <input required {...field("name")} className={input} autoComplete="name" />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className={label}>
                  Email
                  <input
                    required
                    type="email"
                    {...field("email")}
                    className={input}
                    autoComplete="email"
                  />
                </label>
                <label className={label}>
                  Phone
                  <input
                    required
                    type="tel"
                    pattern="[0-9+\s-]{7,}"
                    {...field("phone")}
                    className={input}
                    autoComplete="tel"
                  />
                </label>
              </div>
              <label className={label}>
                Address
                <input
                  required
                  {...field("address")}
                  className={input}
                  autoComplete="street-address"
                />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className={label}>
                  City
                  <input
                    required
                    {...field("city")}
                    className={input}
                    autoComplete="address-level2"
                  />
                </label>
                <label className={label}>
                  Payment method
                  <select {...field("payment")} className={input}>
                    <option>Cash on Delivery</option>
                    <option>Bank Transfer</option>
                  </select>
                </label>
              </div>
              <p className="text-[11px] text-muted-foreground">
                No payment is collected. Your order is saved locally and sent to the store API.
              </p>
            </div>

            <aside className="h-fit rounded-md border border-border p-4">
              <h2 className="font-display text-base font-semibold">Order summary</h2>
              <ul className="mt-3 grid gap-3">
                {lines.map(({ product: p, qty }) => (
                  <li key={p.id} className="flex justify-between gap-3 text-xs">
                    <span className="min-w-0 truncate">
                      {p.title} × {qty}
                    </span>
                    <span className="shrink-0 font-semibold">{money(p.price * qty)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 grid gap-2 border-t border-border pt-4">
                <label htmlFor="promo-code" className="text-xs font-semibold">
                  Promo code
                </label>
                <div className="flex gap-2">
                  <input
                    id="promo-code"
                    value={promoInput}
                    onChange={(e) => {
                      setPromoInput(e.target.value);
                      setPromo(null);
                      setPromoError("");
                    }}
                    className={input}
                    placeholder="Enter code"
                  />
                  <button
                    type="button"
                    onClick={() => void applyPromo()}
                    disabled={checkingPromo || !promoInput.trim()}
                    className="rounded-sm border border-border px-3 text-xs font-semibold disabled:opacity-50"
                  >
                    {checkingPromo ? "Checking…" : "Apply"}
                  </button>
                </div>
                {promoError && (
                  <p role="alert" className="text-xs text-sale">
                    {promoError}
                  </p>
                )}
                {promo && <p className="text-xs text-emerald-700">{promo.code} applied</p>}
              </div>
              <div className="mt-4 grid gap-2 border-t border-border pt-4 text-xs">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{money(total)}</span>
                </div>
                {promo && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Discount</span>
                    <span>−{money(promo.discount)}</span>
                  </div>
                )}
              </div>
              <div className="mt-4 flex justify-between border-t border-border pt-4 text-base font-bold">
                <span>Total</span>
                <span>{money(discountedTotal)}</span>
              </div>
              <button
                type="submit"
                className="mt-5 h-11 w-full rounded-sm bg-brand text-sm font-semibold text-brand-foreground transition hover:opacity-90"
              >
                Place order
              </button>
              <a
                href="/cart"
                className="mt-3 block text-center text-xs font-semibold text-brand underline"
              >
                Back to cart
              </a>
            </aside>
          </form>
        )}
      </div>
    </StorePage>
  );
}
