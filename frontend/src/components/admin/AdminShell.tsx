"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import {
  BadgePercent,
  FileText,
  Files,
  Image as ImageIcon,
  LayoutDashboard,
  LayoutGrid,
  LayoutTemplate,
  Layers,
  LogOut,
  Mail,
  Menu,
  Package,
  QrCode,
  Settings as SettingsIcon,
  ShieldCheck,
  ShoppingBag,
  Star,
  Store,
  Users,
  UserRound,
  X,
} from "lucide-react";
import { adminSignOut, getAdmin, isAdmin } from "@/lib/admin";

const nav = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/profile", label: "My profile", icon: UserRound },
  { href: "/admin/website", label: "Website content", icon: LayoutTemplate },
  { href: "/admin/media", label: "Media library", icon: ImageIcon },
  { href: "/admin/blog", label: "Blog", icon: FileText },
  { href: "/admin/pages", label: "Pages", icon: Files },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/categories", label: "Categories", icon: LayoutGrid },
  { href: "/admin/collections", label: "Collections", icon: Layers },
  { href: "/admin/promotion", label: "Promotions", icon: BadgePercent },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { href: "/admin/reviews", label: "Reviews", icon: Star },
  { href: "/admin/messages", label: "Contact messages", icon: Mail },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/admins", label: "Admin users", icon: ShieldCheck },
  { href: "/admin/payment-qr", label: "Payment methods", icon: QrCode },
  { href: "/admin/settings", label: "Settings", icon: SettingsIcon },
];

const titles: Record<string, string> = Object.fromEntries(
  nav.map((item) => [item.href, item.label]),
);

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isPublic = pathname === "/admin" || pathname === "/admin/forgot-password";
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const admin = getAdmin();

  useEffect(() => {
    setOpen(false);
    if (isPublic) {
      setReady(true);
      return;
    }
    if (!isAdmin()) {
      router.replace("/admin");
      return;
    }
    setReady(true);
  }, [isPublic, pathname, router]);

  if (isPublic) return <>{children}</>;

  if (!ready || !admin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-muted/40">
        <span className="size-8 animate-spin rounded-full border-4 border-brand border-t-transparent" />
      </div>
    );
  }

  const sidebar = (
    <div className="flex h-full flex-col bg-brand text-brand-foreground">
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-white/10 px-5">
        <Link href="/admin/dashboard" className="font-display text-lg font-extrabold italic">
          Sofa One
          <span className="ml-0.5 inline-block size-2 rounded-full bg-sale align-super" />
          <span className="ml-2 align-middle text-[10px] font-semibold uppercase tracking-wider opacity-60">
            Admin
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
          className="text-brand-foreground/70 hover:text-brand-foreground lg:hidden"
        >
          <X className="size-5" />
        </button>
      </div>

      <nav className="admin-sidebar-scrollbar flex-1 overflow-y-auto p-3" aria-label="Admin">
        <ul className="grid gap-1">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition ${
                    active
                      ? "bg-white/15 text-brand-foreground"
                      : "text-brand-foreground/70 hover:bg-white/10 hover:text-brand-foreground"
                  }`}
                >
                  <item.icon className="size-4 shrink-0" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mt-3 grid gap-1 border-t border-white/10 pt-3">
          <a
            href="/"
            className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-brand-foreground/70 transition hover:bg-white/10 hover:text-brand-foreground"
          >
            <Store className="size-4 shrink-0" /> View store
          </a>
          <button
            type="button"
            onClick={() => {
              adminSignOut();
              router.replace("/admin");
            }}
            className="flex items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm font-medium text-brand-foreground/70 transition hover:bg-white/10 hover:text-brand-foreground"
          >
            <LogOut className="size-4 shrink-0" /> Sign out
          </button>
        </div>
      </nav>
    </div>
  );

  return (
    <div className="min-h-screen overflow-x-clip bg-muted/40">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 lg:block">{sidebar}</aside>

      {open && (
        <>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          />
          <aside className="fixed inset-y-0 left-0 z-50 w-60 lg:hidden">{sidebar}</aside>
        </>
      )}

      <div className="lg:ml-60">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-border bg-background px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="inline-flex size-9 items-center justify-center rounded-md text-foreground hover:bg-muted lg:hidden"
            >
              <Menu className="size-5" />
            </button>
            <h1 className="truncate font-display text-lg font-bold">
              {titles[pathname] ?? "Admin"}
            </h1>
          </div>
          <Link
            href="/admin/profile"
            aria-label={`Admin profile for ${admin.name}`}
            title="Admin profile"
            className="flex shrink-0 items-center gap-3 rounded-full outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <div className="hidden text-right sm:block">
              <p className="text-xs font-semibold">{admin.name}</p>
              <p className="text-[10px] text-muted-foreground">{admin.email}</p>
            </div>
            <span className="flex size-9 items-center justify-center rounded-full bg-brand text-xs font-bold text-brand-foreground">
              {admin.name
                .split(" ")
                .map((w) => w[0])
                .slice(0, 2)
                .join("")}
            </span>
          </Link>
        </header>

        <main className="mx-auto w-full min-w-0 max-w-[1440px] px-4 py-5 sm:px-6 lg:px-8 xl:px-10">
          {children}
        </main>
      </div>
    </div>
  );
}
