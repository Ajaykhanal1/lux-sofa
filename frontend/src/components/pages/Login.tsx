"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAuth, nameFromEmail } from "@/components/store/auth";
import { getOrders } from "@/components/store/orders";
import { AuthShell, authInput, authLabel } from "./AuthShell";
import { PasswordInput } from "./PasswordInput";

export function Login() {
  const router = useRouter();
  const { user, ready, login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (ready && user) router.replace("/profile");
  }, [ready, user, router]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const saved = getOrders().find((o) => o.customer.email.toLowerCase() === email.toLowerCase());
    const name = saved?.customer.name || nameFromEmail(email);
    login({ name, email });
    toast.success(`Welcome back, ${name.split(" ")[0]}`);
    router.push("/profile");
  };

  return (
    <AuthShell
      eyebrow="My account"
      title="Sign in"
      subtitle="Sign in to view your profile, orders and wishlist."
    >
      <form onSubmit={submit} className="mt-6 grid gap-4">
        <label className={authLabel}>
          Email
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={authInput}
            autoComplete="email"
            placeholder="you@example.com"
          />
        </label>
        <label className={authLabel}>
          Password
          <PasswordInput
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            placeholder="••••••••"
          />
        </label>
        <a
          href="/forgot-password"
          className="-mt-2 w-fit text-xs font-semibold text-brand underline underline-offset-2"
        >
          Forgot password?
        </a>
        <button
          type="submit"
          className="h-11 w-full rounded-sm bg-brand text-sm font-semibold text-brand-foreground transition hover:opacity-90"
        >
          Sign in
        </button>
        <p className="text-[11px] text-muted-foreground">
          Accounts are saved in this browser. Continue shopping and your orders will appear in your
          profile.
        </p>
        <p className="text-center text-xs text-muted-foreground">
          New here?{" "}
          <a href="/register" className="font-semibold text-brand underline underline-offset-2">
            Create an account
          </a>
        </p>
        <a
          href="/shop"
          className="text-center text-xs font-semibold text-brand underline underline-offset-2"
        >
          Continue shopping
        </a>
      </form>
    </AuthShell>
  );
}
