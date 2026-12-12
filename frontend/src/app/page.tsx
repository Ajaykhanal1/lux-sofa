import type { Metadata } from "next";
import { Home } from "@/components/pages/Home";

const title = "Sofa One Kathmandu — Sofas, Beds & Wardrobes";
const description = "Shop handcrafted sofas, beds, wardrobes and dining furniture in Kathmandu.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function Page() {
  return <Home />;
}
