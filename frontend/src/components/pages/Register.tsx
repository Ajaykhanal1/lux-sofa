"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAuth } from "@/components/store/auth";
import { AuthShell, authInput, authLabel } from "./AuthShell";
import { PasswordInput } from "./PasswordInput";

export function Register() {
  const router = useRouter();
  const { user, ready, login } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  useEffect(() => {
    if (ready && user) router.replace("/profile");
  }, [ready, user, router]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (password !== confirm) {
      toast.error("Passwords do not match");
      return;
    }
    login({ name: name.trim(), email });
    toast.success(`Welcome, ${name.trim().split(" ")[0]}`);
    router.push("/profile");
  };

  return (
    <AuthShell
      eyebrow="My account"
      title="Create account"
      subtitle="Create an account to save your details, orders and wishlist."
    >
      <form onSubmit={submit} className="mt-6 grid gap-4">
        <label className={authLabel}>
          Full name
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={authInput}
            autoComplete="name"
            placeholder="Ram Shrestha"
          />
        </label>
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
            autoComplete="new-password"
            placeholder="At least 6 characters"
          />
        </label>
        <label className={authLabel}>
          Confirm password
          <PasswordInput
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            autoComplete="new-password"
            placeholder="Repeat your password"
          />
        </label>
        <button
          type="submit"
          className="mt-1 h-11 w-full rounded-sm bg-brand text-sm font-semibold text-brand-foreground transition hover:opacity-90"
        >
          Create account
        </button>
        <p className="text-[11px] text-muted-foreground">
          Accounts are saved in this browser. By creating an account you agree to our store terms.
        </p>
        <p className="text-center text-xs text-muted-foreground">
          Already have an account?{" "}
          <a href="/login" className="font-semibold text-brand underline underline-offset-2">
            Sign in
          </a>
        </p>
      </form>
    </AuthShell>
  );
}
