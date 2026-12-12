"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Lock, Mail } from "lucide-react";
import { toast } from "sonner";
import { PasswordInput } from "@/components/pages/PasswordInput";
import { adminSetSession, adminSignIn, isAdmin } from "@/lib/admin";
import { API_URL } from "@/lib/api";

export function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (isAdmin()) router.replace("/admin/dashboard");
  }, [router]);

  const finish = () => {
    toast.success("Welcome back, admin");
    router.replace("/admin/dashboard");
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/api/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data.error || "Invalid email or password");
        return;
      }
      adminSetSession(
        {
          id: data.admin?.id,
          name: data.admin?.name || "Store Admin",
          email: data.admin?.email || email,
          role: data.admin?.role,
        },
        data.token,
      );
      finish();
    } catch {
      // offline fallback keeps the demo login usable
      if (!adminSignIn(email, password)) {
        toast.error("Invalid email or password");
        return;
      }
      finish();
    }
  };

  const input =
    "h-10 w-full rounded-sm border border-border bg-background pl-9 pr-3 text-sm outline-hidden focus:border-brand";

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 px-4 py-10">
      <div className="w-full max-w-md rounded-md border border-border bg-background p-6 shadow-card sm:p-8">
        <p className="font-display text-xl font-extrabold italic tracking-tight">
          Sofa One
          <span className="ml-0.5 inline-block size-2 rounded-full bg-brand align-super" />
        </p>
        <p className="mt-4 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          Admin panel
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold">Sign in</h1>
        <p className="mt-1 text-xs text-muted-foreground">
          Manage products, orders, customers and reviews.
        </p>

        <form onSubmit={(e) => void submit(e)} className="mt-6 grid gap-4">
          <label className="grid gap-1 text-xs font-semibold">
            Email
            <span className="relative mt-0.5">
              <Mail className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={input}
                autoComplete="username"
                placeholder="admin@gmail.com"
              />
            </span>
          </label>
          <label className="grid gap-1 text-xs font-semibold">
            Password
            <span className="mt-0.5 block">
              <PasswordInput
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                placeholder="••••••••"
              />
            </span>
          </label>
          <button
            type="submit"
            className="mt-1 inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-brand text-sm font-semibold text-brand-foreground transition hover:opacity-90"
          >
            <Lock className="size-4" /> Sign in to admin
          </button>
          <div className="flex items-center justify-between text-xs font-semibold">
            <a href="/admin/forgot-password" className="text-brand underline underline-offset-2">
              Forgot password?
            </a>
            <a href="/" className="text-brand underline underline-offset-2">
              Back to store
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
