"use client";

import { useState, type ReactNode } from "react";
import { Footer } from "./Sections";
import { Header, type SearchState } from "./Header";

export function StorePage({ children }: { children: ReactNode }) {
  const [search, setSearch] = useState<SearchState>({ query: "", category: "" });
  const onSearch = (s: SearchState) => {
    const params = new URLSearchParams();
    if (s.query) params.set("search", s.query);
    if (s.category) params.set("category", s.category);
    const qs = params.toString();
    window.location.href = `/shop${qs ? `?${qs}` : ""}`;
  };
  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <Header search={search} onSearch={onSearch} />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
