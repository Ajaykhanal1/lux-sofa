"use client";

import { useState, type FormEvent } from "react";
import { MailCheck } from "lucide-react";
import { AuthShell, authInput, authLabel } from "./AuthShell";

export function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <AuthShell
      eyebrow="My account"
      title="Forgot password"
      subtitle="Enter your email and we will send you reset instructions."
    >
      {sent ? (
        <div className="mt-6 grid gap-4">
          <div className="flex items-start gap-3 rounded-sm border border-border bg-muted/50 p-4">
            <MailCheck className="mt-0.5 size-5 shrink-0 text-brand" />
            <div>
              <p className="text-sm font-semibold">Check your inbox</p>
              <p className="mt-1 text-xs text-muted-foreground">
                If an account exists for <span className="font-semibold">{email}</span>, password
                reset instructions have been sent.
              </p>
            </div>
          </div>
          <p className="text-[11px] text-muted-foreground">
            Password reset is simulated in this local demo — no email is actually sent.
          </p>
          <a
            href="/login"
            className="flex h-11 items-center justify-center rounded-sm bg-brand text-sm font-semibold text-brand-foreground transition hover:opacity-90"
          >
            Back to sign in
          </a>
        </div>
      ) : (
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
          <button
            type="submit"
            className="mt-1 h-11 w-full rounded-sm bg-brand text-sm font-semibold text-brand-foreground transition hover:opacity-90"
          >
            Send reset instructions
          </button>
          <a
            href="/login"
            className="text-center text-xs font-semibold text-brand underline underline-offset-2"
          >
            Back to sign in
          </a>
        </form>
      )}
    </AuthShell>
  );
}
