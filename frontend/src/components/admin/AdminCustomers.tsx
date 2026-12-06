"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { Pencil, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { adminApi } from "@/lib/adminApi";
import { money } from "@/components/store/cart";
import type { Order } from "@/components/store/orders";

type Customer = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  city?: string;
  createdAt?: string;
};

const input =
  "h-9 w-full rounded-sm border border-border bg-background px-2.5 text-xs outline-hidden focus:border-brand";

export function AdminCustomers() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<Customer | null>(null);
  const [form, setForm] = useState<Customer | null>(null);
  const [viewing, setViewing] = useState<Customer | null>(null);

  const load = () => {
    void adminApi<Customer[]>("/customers")
      .then(setCustomers)
      .catch((e: Error) => toast.error(e.message));
    void adminApi<Order[]>("/orders")
      .then(setOrders)
      .catch(() => setOrders([]));
  };

  useEffect(load, []);

  const q = query.trim().toLowerCase();
  const list = customers.filter((c) => !q || `${c.name} ${c.email}`.toLowerCase().includes(q));
  const newThisMonth = customers.filter(
    (c) => c.createdAt && new Date(c.createdAt).getMonth() === new Date().getMonth(),
  ).length;

  const save = async (e: FormEvent) => {
    e.preventDefault();
    if (!form) return;
    try {
      await adminApi(`/customers/${encodeURIComponent(form.id)}`, {
        method: "PATCH",
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          city: form.city,
        }),
      });
      toast.success("Customer saved");
      setEditing(null);
      load();
    } catch (err) {
      toast.error((err as Error).message);
    }
  };

  const remove = async (c: Customer) => {
    if (!window.confirm(`Delete customer ${c.name}?`)) return;
    try {
      await adminApi(`/customers/${encodeURIComponent(c.id)}`, { method: "DELETE" });
      toast.success("Customer deleted");
      load();
    } catch (e) {
      toast.error((e as Error).message);
    }
  };

  const customerOrders = viewing ? orders.filter((o) => o.customer?.email === viewing.email) : [];

  return (
    <div className="grid gap-4">
      <div>
        <h2 className="font-display text-xl font-bold">Customers</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          {customers.length} total · {newThisMonth} new this month.
        </p>
      </div>

      <input
        aria-label="Search customers"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by name or email…"
        className={`${input} w-64`}
      />

      <div className="overflow-x-auto rounded-md border border-border bg-background">
        <table className="w-full min-w-[640px] text-left text-xs">
          <thead className="border-b border-border bg-muted/50 text-[10px] uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-semibold">Name</th>
              <th className="px-4 py-3 font-semibold">Email</th>
              <th className="px-4 py-3 font-semibold">Phone</th>
              <th className="px-4 py-3 font-semibold">Orders</th>
              <th className="px-4 py-3 font-semibold">Spent</th>
              <th className="px-4 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {list.map((c) => {
              const mine = orders.filter((o) => o.customer?.email === c.email);
              return (
                <tr key={c.id} className="hover:bg-muted/30">
                  <td className="px-4 py-3 font-semibold">{c.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{c.email}</td>
                  <td className="px-4 py-3 text-muted-foreground">{c.phone || "—"}</td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => setViewing(c)}
                      className="font-semibold text-brand hover:underline"
                    >
                      {mine.length}
                    </button>
                  </td>
                  <td className="px-4 py-3 font-semibold">
                    {money(mine.reduce((sum, o) => sum + o.total, 0))}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          setEditing(c);
                          setForm(c);
                        }}
                        aria-label={`Edit ${c.name}`}
                        className="inline-flex size-7 items-center justify-center rounded-sm border border-border text-muted-foreground transition hover:border-brand hover:text-brand"
                      >
                        <Pencil className="size-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => void remove(c)}
                        aria-label={`Delete ${c.name}`}
                        className="inline-flex size-7 items-center justify-center rounded-sm border border-border text-muted-foreground transition hover:border-sale hover:text-sale"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {!list.length && (
          <p className="px-4 py-16 text-center text-sm text-muted-foreground">
            No customers found.
          </p>
        )}
      </div>

      {editing && form && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={(e) => void save(e)}
            role="dialog"
            aria-modal="true"
            aria-label="Edit customer"
            className="w-full max-w-md rounded-md border border-border bg-background p-5"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">Edit customer</h3>
              <button type="button" onClick={() => setEditing(null)} aria-label="Close">
                <X className="size-5 text-muted-foreground" />
              </button>
            </div>
            <div className="mt-4 grid gap-3">
              {(["name", "email", "phone", "city"] as const).map((key) => (
                <label key={key} className="grid gap-1 text-xs font-semibold capitalize">
                  {key}
                  <input
                    value={form[key] || ""}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    className={input}
                  />
                </label>
              ))}
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="h-9 rounded-sm border border-border px-4 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-9 rounded-sm bg-brand px-5 text-xs font-semibold text-brand-foreground"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}

      {viewing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Customer orders"
            className="w-full max-w-lg rounded-md border border-border bg-background p-5"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">{viewing.name}’s orders</h3>
              <button type="button" onClick={() => setViewing(null)} aria-label="Close">
                <X className="size-5 text-muted-foreground" />
              </button>
            </div>
            <ul className="mt-4 divide-y divide-border">
              {customerOrders.map((o) => (
                <li key={o.number} className="flex items-center justify-between py-2 text-xs">
                  <Link
                    href={`/admin/orders/${encodeURIComponent(o.number)}`}
                    className="font-semibold text-brand hover:underline"
                  >
                    {o.number}
                  </Link>
                  <span className="text-muted-foreground">{o.status}</span>
                  <span className="font-semibold">{money(o.total)}</span>
                </li>
              ))}
              {!customerOrders.length && (
                <li className="py-6 text-center text-xs text-muted-foreground">No orders yet.</li>
              )}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
