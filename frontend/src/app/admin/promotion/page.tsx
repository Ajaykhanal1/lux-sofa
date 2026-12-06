import Link from "next/link";
import { BadgePercent, TicketPercent, Zap } from "lucide-react";

export default function Page() {
  const cards = [
    {
      href: "/admin/promotion/flash-sale",
      title: "Flash sale",
      detail: "Choose which products appear in flash-sale deals.",
      icon: Zap,
    },
    {
      href: "/admin/promotion/promo-codes",
      title: "Promo codes",
      detail: "Create and manage discount codes for checkout.",
      icon: TicketPercent,
    },
  ];

  return (
    <div className="grid gap-4">
      <div>
        <h2 className="font-display text-xl font-bold">Promotions</h2>
        <p className="mt-1 text-xs text-muted-foreground">Deals and discounts across the store.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="flex items-center gap-4 rounded-md border border-border bg-background p-5 transition hover:border-brand"
          >
            <span className="flex size-11 items-center justify-center rounded-full bg-muted text-brand">
              <c.icon className="size-5" />
            </span>
            <span>
              <span className="block font-display text-base font-semibold">{c.title}</span>
              <span className="mt-0.5 block text-xs text-muted-foreground">{c.detail}</span>
            </span>
          </Link>
        ))}
      </div>
      <p className="flex items-center gap-2 text-[11px] text-muted-foreground">
        <BadgePercent className="size-3.5" /> Changes take effect after the catalog is saved.
      </p>
    </div>
  );
}
