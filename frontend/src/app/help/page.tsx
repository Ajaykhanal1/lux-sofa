import type { Metadata } from "next";
import { Help } from "@/components/pages/InfoPages";

export const metadata: Metadata = { title: "Help & Support — Lux Sofa" };

export default function HelpPage() {
  return <Help />;
}
