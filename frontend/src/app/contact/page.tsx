import type { Metadata } from "next";
import { Contact } from "@/components/pages/InfoPages";

export const metadata: Metadata = { title: "Contact Us — Lux Sofa" };

type SearchParams = Record<string, string | string[] | undefined>;

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const subject = Array.isArray(params.subject) ? params.subject[0] : params.subject;
  return <Contact initialSubject={subject || "General"} />;
}
