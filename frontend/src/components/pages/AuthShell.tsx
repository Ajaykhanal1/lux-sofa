"use client";

import type { ReactNode } from "react";
import { BadgeCheck, ShieldCheck, Truck } from "lucide-react";
import { StorePage } from "@/components/store/StorePage";
import { site } from "@/data/products";

export const authInput =
  "h-10 w-full rounded-sm border border-border bg-background px-3 text-sm outline-hidden focus:border-brand";
export const authLabel = "grid gap-1 text-xs font-semibold";

const perks = [
  { icon: Truck, text: "Free delivery across Kathmandu Valley" },
  { icon: BadgeCheck, text: "15-year warranty on sofa frames" },
  { icon: ShieldCheck, text: "Handcrafted furniture, made in Nepal" },
];

export function AuthShell({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <StorePage>
      <div className="mx-auto max-w-[1280px] px-4 py-8 lg:px-6">
        <div className="mx-auto grid max-w-4xl overflow-hidden rounded-md border border-border md:grid-cols-2">
          <div className="relative hidden overflow-hidden bg-hero-dark md:block">
            <img
              src={site.hero.main}
              alt="Handcrafted luxury sofa set"
              className="size-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-hero-dark/95 via-hero-dark/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-brand-foreground">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-brand-foreground/70">
                {site.name}
              </p>
              <h2 className="mt-1 font-display text-xl font-bold">
                Your home, furnished with care
              </h2>
              <ul className="mt-4 grid gap-2">
                {perks.map((p) => (
                  <li key={p.text} className="flex items-center gap-2 text-[11px]">
                    <p.icon className="size-4 shrink-0" /> {p.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              {eyebrow}
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold">{title}</h1>
            <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p>
            {children}
          </div>
        </div>
      </div>
    </StorePage>
  );
}
