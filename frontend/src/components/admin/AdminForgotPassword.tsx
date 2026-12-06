"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { adminApi } from "@/lib/adminApi";
import { PasswordInput } from "@/components/pages/PasswordInput";

export function AdminForgotPassword() {
  const [step, setStep] = useState(0);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const sendCode = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const data = await adminApi<{ hint?: string }>("/forgot", {
        method: "POST",
        body: JSON.stringify({ email }),
      });
      toast.success(`Reset code sent. Demo code: ${data.hint}`);
      setStep(1);
    } catch (err) {
      toast.error((err as Error).message);
    }
  };

  const verify = async (e: FormEvent) => {
    e.preventDefault();
    if (code.length !== 6) {
      toast.error("Enter the 6-digit code");
      return;
    }
    setStep(2);
  };

  const reset = async (e: FormEvent) => {
    e.preventDefault();
    if (password !== confirm) {
      toast.error("Passwords do not match");
      return;
    }
    try {
      await adminApi("/reset", {
        method: "POST",
        body: JSON.stringify({ code, newPassword: password }),
      });
      setStep(3);
      toast.success("Password reset");
    } catch (err) {
      toast.error((err as Error).message);
    }
  };

  const input =
    "h-10 w-full rounded-sm border border-border bg-background px-3 text-sm outline-hidden focus:border-brand";

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 px-4">
      <div className="w-full max-w-md rounded-md border border-border bg-background p-7">
        <p className="font-display text-xl font-extrabold italic tracking-tight">Lux Sofa</p>
        <p className="mt-4 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          Admin panel
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold">Reset password</h1>

        {step === 0 && (
          <form onSubmit={(e) => void sendCode(e)} className="mt-6 grid gap-4">
            <label className="grid gap-1 text-xs font-semibold">
              Admin email
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={input}
              />
            </label>
            <button
              type="submit"
              className="h-11 rounded-sm bg-brand text-sm font-semibold text-brand-foreground"
            >
              Send reset code
            </button>
          </form>
        )}

        {step === 1 && (
          <form onSubmit={(e) => void verify(e)} className="mt-6 grid gap-4">
            <label className="grid gap-1 text-xs font-semibold">
              6-digit code
              <input
                required
                inputMode="numeric"
                maxLength={6}
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                className={`${input} text-center text-lg tracking-[0.5em]`}
              />
            </label>
            <button
              type="submit"
              className="h-11 rounded-sm bg-brand text-sm font-semibold text-brand-foreground"
            >
              Verify code
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={(e) => void reset(e)} className="mt-6 grid gap-4">
            <label className="grid gap-1 text-xs font-semibold">
              New password
              <PasswordInput
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
              />
            </label>
            <label className="grid gap-1 text-xs font-semibold">
              Confirm password
              <PasswordInput
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                autoComplete="new-password"
              />
            </label>
            <button
              type="submit"
              className="h-11 rounded-sm bg-brand text-sm font-semibold text-brand-foreground"
            >
              Reset password
            </button>
          </form>
        )}

        {step === 3 && (
          <div className="mt-6 grid gap-4">
            <p className="text-sm text-muted-foreground">Your password has been reset.</p>
            <Link
              href="/admin"
              className="inline-flex h-11 items-center justify-center rounded-sm bg-brand text-sm font-semibold text-brand-foreground"
            >
              Back to sign in
            </Link>
          </div>
        )}

        <Link
          href="/admin"
          className="mt-4 block text-center text-xs font-semibold text-brand underline"
        >
          Back to sign in
        </Link>
      </div>
    </div>
  );
}
