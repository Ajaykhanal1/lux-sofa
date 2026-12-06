"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Clock, Package, ShoppingBag, TrendingUp, Users } from "lucide-react";
import { money } from "@/components/store/cart";
import { adminApi } from "@/lib/adminApi";

type Stats = {
  period: string;
  total_orders: number;
  total_revenue: number;
  total_products: number;
  total_customers: number;
  low_stock_products: number;
  out_of_stock_products: number;
  best_selling: { title: string; qty: number; revenue: number }[];
  out_of_stock: { id: string; title: string; sku: string }[];
  top_customers: { name: string; email: string; orders: number; spent: number }[];
  status_breakdown: Record<string, number>;
  daily_stats: { date: string; orders: number; revenue: number }[];
  periods: string[];
};

const periods = [
  ["all_time", "All time"],
  ["today", "Today"],
  ["yesterday", "Yesterday"],
  ["last_7_days", "Last 7 days"],
  ["last_30_days", "Last 30 days"],
  ["last_3_months", "Last 3 months"],
  ["last_6_months", "Last 6 months"],
  ["this_year", "This year"],
  ["last_year", "Last year"],
];

export function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  const [period, setPeriod] = useState("all_time");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  useEffect(() => {
    setStats(null);
    setError("");
    void adminApi<Stats>(`/dashboard/stats?period=${encodeURIComponent(period)}`)
      .then(setStats)
      .catch((err: Error) => setError(err.message || "Could not load stats."));
  }, [period, retry]);

  const applyCustom = () => {
    if (from && to) setPeriod(`custom_${from}_${to}`);
  };

  const cards = stats
    ? [
        {
          label: "Revenue",
          value: money(stats.total_revenue),
          icon: TrendingUp,
          gradient: "from-emerald-600 to-teal-700",
          shadow: "shadow-emerald-700/30",
          glow: "bg-emerald-300/30",
        },
        {
          label: "Orders",
          value: String(stats.total_orders),
          icon: ShoppingBag,
          gradient: "from-blue-700 to-violet-800",
          shadow: "shadow-blue-700/30",
          glow: "bg-blue-300/30",
        },
        {
          label: "Customers",
          value: String(stats.total_customers),
          icon: Users,
          gradient: "from-pink-600 to-purple-800",
          shadow: "shadow-pink-700/30",
          glow: "bg-pink-300/30",
        },
        {
          label: "Products",
          value: String(stats.total_products),
          icon: Package,
          gradient: "from-cyan-700 to-blue-800",
          shadow: "shadow-cyan-700/30",
          glow: "bg-cyan-300/30",
        },
        {
          label: "Low stock",
          value: String(stats.low_stock_products),
          icon: Clock,
          gradient: "from-amber-600 to-red-700",
          shadow: "shadow-amber-700/30",
          glow: "bg-amber-300/30",
        },
        {
          label: "Out of stock",
          value: String(stats.out_of_stock_products),
          icon: Package,
          gradient: "from-rose-700 to-red-900",
          shadow: "shadow-rose-800/30",
          glow: "bg-rose-300/30",
        },
      ]
    : [];

  return (
    <div className="grid min-w-0 gap-6">
      <div className="flex flex-col items-start justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-xl font-bold">Store overview</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Sales, orders and catalogue health at a glance.
          </p>
        </div>
        <div className="grid w-full grid-cols-2 gap-2 sm:w-auto sm:flex sm:flex-wrap sm:items-center">
          <select
            aria-label="Reporting period"
            value={periods.some(([value]) => value === period) ? period : "custom"}
            onChange={(e) => setPeriod(e.target.value)}
            className="col-span-2 h-10 w-full rounded-sm border border-border bg-background px-2 text-xs outline-hidden focus:border-brand sm:col-span-1 sm:w-auto"
          >
            {periods.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
            {!periods.some(([value]) => value === period) && (
              <option value="custom">Custom range</option>
            )}
          </select>
          <input
            type="date"
            aria-label="From date"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="h-10 w-full rounded-sm border border-border bg-background px-2 text-xs outline-hidden focus:border-brand sm:w-auto"
          />
          <input
            type="date"
            aria-label="To date"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="h-10 w-full rounded-sm border border-border bg-background px-2 text-xs outline-hidden focus:border-brand sm:w-auto"
          />
          <button
            type="button"
            onClick={applyCustom}
            className="col-span-2 h-10 rounded-sm border border-border px-3 text-xs font-semibold transition hover:border-brand hover:text-brand sm:col-span-1"
          >
            Apply
          </button>
        </div>
      </div>

      {!stats ? (
        <div className="rounded-md border border-border bg-background p-10 text-center text-sm text-muted-foreground">
          <p>{error ? `Could not load stats: ${error}` : "Loading stats…"}</p>
          {error && (
            <button
              type="button"
              onClick={() => setRetry((n) => n + 1)}
              className="mt-3 h-9 rounded-sm bg-brand px-4 text-xs font-semibold text-brand-foreground"
            >
              Retry
            </button>
          )}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 xl:grid-cols-3">
            {cards.map((s) => (
              <div
                key={s.label}
                className={`relative min-w-0 overflow-hidden rounded-md bg-gradient-to-br p-4 text-white shadow-lg ${s.gradient} ${s.shadow}`}
              >
                <div
                  className={`absolute -top-8 -right-8 size-24 rounded-full blur-2xl ${s.glow}`}
                />
                <div className="relative flex items-center justify-between">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-white/80">
                    {s.label}
                  </p>
                  <span className="flex size-8 items-center justify-center rounded-lg bg-white/20 ring-1 ring-white/30">
                    <s.icon className="size-4" />
                  </span>
                </div>
                <p className="relative mt-3 break-words font-display text-xl font-bold text-white sm:text-2xl">
                  {s.value}
                </p>
              </div>
            ))}
          </div>

          <div className="grid min-w-0 gap-4 border-t border-border pt-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
            <section className="min-w-0 rounded-md border border-border bg-background p-4">
              <h3 className="font-display text-base font-semibold">Sales activity</h3>
              <div className="mt-4 h-56 sm:h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats.daily_stats}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis
                      dataKey="date"
                      tick={{ fontSize: 10 }}
                      minTickGap={16}
                      tickFormatter={(v: string) => v.slice(5)}
                    />
                    <YAxis tick={{ fontSize: 10 }} />
                    <Tooltip formatter={(v: number) => money(v)} />
                    <Bar dataKey="revenue" fill="var(--brand)" radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>

            <section className="min-w-0 rounded-md border border-border bg-background p-4">
              <h3 className="font-display text-base font-semibold">Order status</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {Object.entries(stats.status_breakdown).length ? (
                  Object.entries(stats.status_breakdown).map(([status, count]) => (
                    <span
                      key={status}
                      className="rounded-sm border border-border px-2.5 py-1.5 text-xs font-semibold"
                    >
                      {status} · {count}
                    </span>
                  ))
                ) : (
                  <p className="text-xs text-muted-foreground">No orders in this period.</p>
                )}
              </div>
              <h3 className="mt-6 font-display text-base font-semibold">Best sellers</h3>
              <ul className="mt-2 divide-y divide-border">
                {stats.best_selling.slice(0, 5).map((p) => (
                  <li key={p.title} className="flex justify-between gap-3 py-2 text-xs">
                    <span className="min-w-0 truncate">{p.title}</span>
                    <span className="shrink-0 font-semibold">{p.qty} sold</span>
                  </li>
                ))}
                {!stats.best_selling.length && (
                  <li className="py-2 text-xs text-muted-foreground">No sales yet.</li>
                )}
              </ul>
            </section>
          </div>

          <div className="grid min-w-0 gap-4 border-t border-border pt-6 lg:grid-cols-2">
            <section className="min-w-0 rounded-md border border-border bg-background">
              <div className="border-b border-border px-4 py-3">
                <h3 className="font-display text-base font-semibold">Top customers</h3>
              </div>
              <ul className="divide-y divide-border">
                {stats.top_customers.slice(0, 5).map((c) => (
                  <li key={c.email} className="flex justify-between gap-3 px-4 py-3 text-xs">
                    <span className="min-w-0 truncate">
                      <span className="font-semibold">{c.name}</span>
                      <span className="ml-1 text-muted-foreground">{c.orders} orders</span>
                    </span>
                    <span className="shrink-0 font-semibold">{money(c.spent)}</span>
                  </li>
                ))}
                {!stats.top_customers.length && (
                  <li className="px-4 py-6 text-center text-xs text-muted-foreground">
                    No customers yet.
                  </li>
                )}
              </ul>
            </section>

            <section className="min-w-0 rounded-md border border-border bg-background">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <h3 className="font-display text-base font-semibold">Out of stock</h3>
                <Link
                  href="/admin/products"
                  className="text-xs font-semibold text-brand hover:underline"
                >
                  Manage products
                </Link>
              </div>
              <ul className="divide-y divide-border">
                {stats.out_of_stock.slice(0, 5).map((p) => (
                  <li
                    key={p.id}
                    className="flex min-w-0 items-start justify-between gap-3 px-4 py-3 text-xs"
                  >
                    <span className="min-w-0 truncate font-semibold">{p.title}</span>
                    <span className="shrink-0 text-muted-foreground">{p.sku}</span>
                  </li>
                ))}
                {!stats.out_of_stock.length && (
                  <li className="px-4 py-6 text-center text-xs text-muted-foreground">
                    Everything is in stock.
                  </li>
                )}
              </ul>
            </section>
          </div>
        </>
      )}
    </div>
  );
}
