import type { Metadata } from "next";
import { Help } from "@/components/pages/InfoPages";

export const metadata: Metadata = { title: "Help & Support — Sofa One" };

export default function HelpPage() {
  return <Help />;
}
