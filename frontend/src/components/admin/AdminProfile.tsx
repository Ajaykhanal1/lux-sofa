"use client";

import Link from "next/link";
import { ArrowLeft, Mail, ShieldCheck, UserRound } from "lucide-react";
import { getAdmin } from "@/lib/admin";

type AdminProfileData = {
  id?: string;
  name: string;
  email: string;
  role?: string;
};

const roleLabels: Record<string, string> = {
  superadmin: "Super administrator",
  admin: "Administrator",
  staff: "Staff",
};

export function AdminProfile() {
  const session = getAdmin();
  const profile: AdminProfileData = session || { name: "Admin", email: "" };
  const name = profile.name;
  const email = profile.email;
  const role = profile.role ? roleLabels[profile.role] || profile.role : "Admin account";
  const initials = name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="mx-auto grid w-full max-w-4xl gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5">
        <div>
          <p className="text-xs font-medium text-muted-foreground">Admin account</p>
          <h2 className="mt-1 font-display text-2xl font-bold">Profile</h2>
        </div>
        <Link
          href="/admin/dashboard"
          className="inline-flex h-10 items-center gap-2 rounded-sm border border-border bg-background px-3 text-sm font-semibold hover:border-brand hover:text-brand"
        >
          <ArrowLeft className="size-4" /> Dashboard
        </Link>
      </div>

      <section className="overflow-hidden rounded-md border border-border bg-background">
        <div className="flex flex-col gap-4 bg-brand p-5 text-brand-foreground sm:flex-row sm:items-center sm:p-7">
          <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-white/15 text-xl font-bold ring-1 ring-white/25">
            {initials}
          </span>
          <div className="min-w-0">
            <h3 className="break-words font-display text-xl font-bold">{name}</h3>
            <p className="mt-1 break-all text-sm text-brand-foreground/75">{email}</p>
            <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
              <ShieldCheck className="size-3.5" /> {role}
            </span>
          </div>
        </div>

        <div className="p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
            <div>
              <h3 className="font-display text-base font-semibold">Account details</h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Your administrator identity and access level.
              </p>
            </div>
          </div>

          <dl className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="min-w-0 rounded-sm border border-border p-4">
              <dt className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <UserRound className="size-4" /> Full name
              </dt>
              <dd className="mt-2 break-words text-sm font-semibold">{name}</dd>
            </div>
            <div className="min-w-0 rounded-sm border border-border p-4">
              <dt className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <Mail className="size-4" /> Email address
              </dt>
              <dd className="mt-2 break-all text-sm font-semibold">{email}</dd>
            </div>
            <div className="min-w-0 rounded-sm border border-border p-4">
              <dt className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <ShieldCheck className="size-4" /> Access role
              </dt>
              <dd className="mt-2 break-words text-sm font-semibold">{role}</dd>
            </div>
            {profile.id && (
              <div className="min-w-0 rounded-sm border border-border p-4">
                <dt className="text-xs font-medium text-muted-foreground">Admin ID</dt>
                <dd className="mt-2 break-all text-sm font-semibold">{profile.id}</dd>
              </div>
            )}
          </dl>
        </div>
      </section>
    </div>
  );
}
