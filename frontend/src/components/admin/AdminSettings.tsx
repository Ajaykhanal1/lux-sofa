"use client";

import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { adminApi } from "@/lib/adminApi";
import { PasswordInput } from "@/components/pages/PasswordInput";
import { MediaImagePicker } from "./MediaImagePicker";

type Values = Record<string, unknown>;

const input =
  "h-9 w-full rounded-sm border border-border bg-background px-2.5 text-xs outline-hidden focus:border-brand";

export function AdminSettings({
  initialTab = "general",
}: {
  initialTab?: "general" | "payment" | "security";
}) {
  const [tab, setTab] = useState<"general" | "payment" | "security">(initialTab);
  const [settings, setSettings] = useState<Values>({});
  const [payment, setPayment] = useState<Values>({});
  const [security, setSecurity] = useState({ currentPassword: "", newPassword: "", confirm: "" });

  useEffect(() => {
    void adminApi<Values>("/settings").then((data) =>
      setSettings({ seoTitle: "", seoDescription: "", ...data }),
    );
    void adminApi<Values>("/paymentQr").then(setPayment);
  }, []);

  const saveObject = async (resource: string, values: Values) => {
    try {
      await adminApi(`/${resource}`, { method: "PATCH", body: JSON.stringify(values) });
      toast.success("Settings saved");
    } catch (e) {
      toast.error((e as Error).message);
    }
  };

  const changePassword = async (e: FormEvent) => {
    e.preventDefault();
    if (security.newPassword !== security.confirm) {
      toast.error("New passwords do not match");
      return;
    }
    try {
      await adminApi("/settings/password", {
        method: "POST",
        body: JSON.stringify({
          currentPassword: security.currentPassword,
          newPassword: security.newPassword,
        }),
      });
      setSecurity({ currentPassword: "", newPassword: "", confirm: "" });
      toast.success("Password changed");
    } catch (err) {
      toast.error((err as Error).message);
    }
  };

  const tabs = [
    ["general", "Store details"],
    ["payment", "Payment methods"],
    ["security", "Change password"],
  ] as const;

  return (
    <div className="grid gap-4">
      <div>
        <h2 className="font-display text-xl font-bold">Settings</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Store details, payment methods and account security.
        </p>
      </div>

      <div className="flex gap-1 border-b border-border">
        {tabs.map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`-mb-px border-b-2 px-3 py-2 text-xs font-semibold transition ${
              tab === key
                ? "border-brand text-brand"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "general" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void saveObject("settings", settings);
          }}
          className="grid max-w-3xl gap-3 rounded-md border border-border bg-background p-5"
        >
          {Object.keys(settings).map((key) => {
            const value = settings[key];
            if (typeof value === "object" && value !== null) return null;
            return (
              <label key={key} className="grid gap-1 text-xs font-semibold capitalize">
                {key.replace(/([A-Z])/g, " $1")}
                <input
                  value={String(value ?? "")}
                  onChange={(e) => setSettings((s) => ({ ...s, [key]: e.target.value }))}
                  className={input}
                />
              </label>
            );
          })}
          <button
            type="submit"
            className="mt-2 h-9 w-fit rounded-sm bg-brand px-5 text-xs font-semibold text-brand-foreground"
          >
            Save changes
          </button>
        </form>
      )}

      {tab === "payment" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void saveObject("paymentQr", payment);
          }}
          className="grid max-w-3xl gap-3 rounded-md border border-border bg-background p-5"
        >
          {[
            ["bankName", "Bank name"],
            ["bankAccountHolder", "Account holder"],
            ["bankAccountNumber", "Account number"],
            ["whatsappNumber", "WhatsApp number"],
            ["bankQrImage", "Bank QR image"],
          ].map(([key, label]) => (
            <label key={key} className="grid gap-1 text-xs font-semibold">
              {label}
              {key === "bankQrImage" ? (
                <MediaImagePicker
                  value={String(payment[key] ?? "")}
                  onChange={(value) => setPayment((p) => ({ ...p, [key]: value }))}
                />
              ) : (
                <input
                  value={String(payment[key] ?? "")}
                  onChange={(e) => setPayment((p) => ({ ...p, [key]: e.target.value }))}
                  className={input}
                />
              )}
            </label>
          ))}
          <label className="flex items-center gap-2 text-xs font-semibold">
            <input
              type="checkbox"
              checked={!!payment.codEnabled}
              onChange={(e) => setPayment((p) => ({ ...p, codEnabled: e.target.checked }))}
              className="size-4 accent-[var(--brand)]"
            />
            Cash on delivery enabled
          </label>
          <button
            type="submit"
            className="mt-2 h-9 w-fit rounded-sm bg-brand px-5 text-xs font-semibold text-brand-foreground"
          >
            Save payment methods
          </button>
        </form>
      )}

      {tab === "security" && (
        <form
          onSubmit={(e) => void changePassword(e)}
          className="grid max-w-md gap-3 rounded-md border border-border bg-background p-5"
        >
          <label className="grid gap-1 text-xs font-semibold">
            Current password
            <PasswordInput
              value={security.currentPassword}
              onChange={(e) => setSecurity((s) => ({ ...s, currentPassword: e.target.value }))}
              autoComplete="current-password"
            />
          </label>
          <label className="grid gap-1 text-xs font-semibold">
            New password
            <PasswordInput
              value={security.newPassword}
              onChange={(e) => setSecurity((s) => ({ ...s, newPassword: e.target.value }))}
              autoComplete="new-password"
            />
          </label>
          <label className="grid gap-1 text-xs font-semibold">
            Confirm new password
            <PasswordInput
              value={security.confirm}
              onChange={(e) => setSecurity((s) => ({ ...s, confirm: e.target.value }))}
              autoComplete="new-password"
            />
          </label>
          <button
            type="submit"
            className="mt-2 h-9 w-fit rounded-sm bg-brand px-5 text-xs font-semibold text-brand-foreground"
          >
            Change password
          </button>
        </form>
      )}
    </div>
  );
}
