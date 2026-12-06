"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Heart, Mail, Package, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { StorePage } from "@/components/store/StorePage";
import { useAuth } from "@/components/store/auth";
import { useCart } from "@/components/store/cart";
import { getOrders } from "@/components/store/orders";

export function Profile() {
  const router = useRouter();
  const { user, ready, logout } = useAuth();
  const { wishlist } = useCart();
  const orders = getOrders().filter(
    (o) => o.customer.email.toLowerCase() === user?.email.toLowerCase(),
  );

  useEffect(() => {
    if (ready && !user) router.replace("/login");
  }, [ready, user, router]);

  if (!ready || !user) return null;

  const initials = user.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const cards = [
    { icon: Package, label: "My orders", value: `${orders.length} placed`, href: "/orders" },
    { icon: Heart, label: "Wishlist", value: `${wishlist.length} saved`, href: "/wishlist" },
    { icon: ShoppingBag, label: "Continue shopping", value: "Browse collections", href: "/shop" },
  ];

  return (
    <StorePage>
      <div className="mx-auto max-w-[1280px] px-4 py-6 lg:px-6">
        <div className="flex flex-wrap items-center gap-4 rounded-md border border-border p-4 sm:p-6">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-brand font-display text-lg font-bold text-brand-foreground">
            {initials}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              My account
            </p>
            <h1 className="mt-0.5 truncate font-display text-2xl font-bold">{user.name}</h1>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
              <Mail className="size-3.5" /> {user.email}
            </p>
          </div>
          <button
            onClick={() => {
              logout();
              toast.success("Signed out");
              router.push("/login");
            }}
            className="h-9 rounded-sm border border-border px-4 text-xs font-semibold transition hover:border-brand hover:text-brand"
          >
            Sign out
          </button>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {cards.map((c) => (
            <a
              key={c.label}
              href={c.href}
              className="flex items-center gap-3 rounded-md border border-border p-4 transition hover:border-brand"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-brand">
                <c.icon className="size-[18px]" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold">{c.label}</span>
                <span className="block text-[11px] text-muted-foreground">{c.value}</span>
              </span>
            </a>
          ))}
        </div>

        <p className="mt-4 text-[11px] text-muted-foreground">
          Your account details are stored in this browser only.
        </p>
      </div>
    </StorePage>
  );
}
