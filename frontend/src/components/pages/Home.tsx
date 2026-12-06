"use client";

import { useState } from "react";
import { Header, type SearchState } from "@/components/store/Header";
import { useStoreConfig } from "@/components/store/StoreConfig";
import { ActiveBanners, CampaignStrip, Footer, SectionRenderer } from "@/components/store/Sections";
import { HomeSkeleton } from "@/components/store/HomeSkeleton";

export function Home() {
  const [search, setSearch] = useState<SearchState>({ query: "", category: "" });
  const { config, loading, error, refresh } = useStoreConfig();
  const pick = (category: string) => {
    setSearch({ query: "", category });
    document.getElementById("best-sellers")?.scrollIntoView({ behavior: "smooth" });
  };
  const sections = config
    ? [...config.homepageSections]
        .filter((section) => section.enabled !== false)
        .sort((a, b) => a.position - b.position)
    : [];

  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <Header search={search} onSearch={setSearch} />
      {config ? (
        <>
          <ActiveBanners />
          <CampaignStrip />
          <main>
            {sections.map((section) => (
              <SectionRenderer
                key={section.id}
                section={section}
                search={search}
                onPick={pick}
                onClear={() => setSearch({ query: "", category: "" })}
              />
            ))}
            {!sections.length && (
              <p className="mx-auto max-w-[1280px] px-4 py-12 text-center text-sm text-muted-foreground lg:px-6">
                No homepage sections are available.
              </p>
            )}
          </main>
          <Footer />
        </>
      ) : loading ? (
        <HomeSkeleton />
      ) : error ? (
        <main className="mx-auto max-w-[1280px] px-4 py-16 text-center lg:px-6">
          <p className="text-sm text-muted-foreground">The homepage content couldn’t be loaded.</p>
          <button
            type="button"
            onClick={refresh}
            className="mt-4 rounded-sm bg-brand px-5 py-2 text-xs font-semibold text-brand-foreground"
          >
            Try again
          </button>
        </main>
      ) : null}
    </div>
  );
}
