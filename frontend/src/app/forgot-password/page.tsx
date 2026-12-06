import type { Metadata } from "next";
import { ForgotPassword } from "@/components/pages/ForgotPassword";

export const metadata: Metadata = { title: "Forgot password — Lux Sofa" };

export default function Page() {
  return <ForgotPassword />;
}
