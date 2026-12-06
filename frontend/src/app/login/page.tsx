import type { Metadata } from "next";
import { Login } from "@/components/pages/Login";

export const metadata: Metadata = { title: "Sign in — Lux Sofa" };

export default function Page() {
  return <Login />;
}
