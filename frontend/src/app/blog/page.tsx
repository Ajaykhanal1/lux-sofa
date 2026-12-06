import type { Metadata } from "next";
import { BlogIndex } from "@/components/pages/Blog";

export const metadata: Metadata = { title: "Blog — Lux Sofa" };

export default function BlogPage() {
  return <BlogIndex />;
}
