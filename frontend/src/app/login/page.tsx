import type { Metadata } from "next";
import { Login } from "@/components/pages/Login";

export const metadata: Metadata = { title: "Sign in — Sofa One" };

export default function Page() {
  return <Login />;
}
