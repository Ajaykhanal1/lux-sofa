"use client";

import { useEffect, useState } from "react";
import { ChevronDown, ChevronUp, Eye, Plus, RefreshCw, Save, Send, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { adminApi } from "@/lib/adminApi";
import { MediaImagePicker } from "./MediaImagePicker";

type Section = {
  id: string;
  type: string;
  position: number;
  enabled: boolean;
  title: string;
  subtitle?: string;
  description?: string;
  config: Record<string, unknown>;
};

type Banner = {
  id: string;
  title?: string;
  subtitle?: string;
  image?: string;
  mobileImage?: string;
  link?: string;
  linkText?: string;
  position?: number;
  enabled?: boolean;
  startsAt?: string;
  endsAt?: string;
};

type Campaign = {
  id: string;
  name?: string;
  message?: string;
  linkText?: string;
  link?: string;
  startsAt?: string;
  endsAt?: string;
  enabled?: boolean;
};

type Badge = { id: string; label: string; tone: string; enabled: boolean };

type Document = {
  key: string;
  draft: unknown;
  published: unknown;
  publishedAt?: string;
  updatedAt?: string;
};

type Content = Record<string, Document>;

const tabs = [
  { key: "homepageSections", label: "Homepage builder" },
  { key: "navigation", label: "Navigation" },
  { key: "footer", label: "Footer" },
  { key: "theme", label: "Theme" },
  { key: "banners", label: "Banners" },
  { key: "campaigns", label: "Campaigns" },
  { key: "badges", label: "Badges" },
  { key: "pageContent", label: "Page content" },
] as const;

const sectionTypes = [
  "hero",
  "categories",
  "services",
  "deals",
  "bestsellers",
  "newarrivals",
  "featured",
  "category",
  "promos",
  "testimonials",
];

const defaultSection = (type: string, position: number): Section => ({
  id: `${type}-${Date.now()}`,
  type,
  position,
  enabled: true,
  title: type.charAt(0).toUpperCase() + type.slice(1),
  subtitle: "",
  description: "",
  config:
    type === "hero"
      ? { autoplay: true, interval: 6000, slides: [] }
      : type === "categories" || type === "services" || type === "promos"
        ? { items: [] }
        : type === "category"
          ? { mode: "auto", category: "", limit: 8 }
          : { mode: "auto", productIds: [], limit: 8 },
});

const input =
  "h-9 w-full rounded-sm border border-border bg-background px-2.5 text-xs outline-hidden focus:border-brand";

export function AdminWebsite() {
  const [content, setContent] = useState<Content>({});
  const [tab, setTab] = useState<(typeof tabs)[number]["key"]>("homepageSections");
  const [sections, setSections] = useState<Section[]>([]);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [badges, setBadges] = useState<Badge[]>([]);
  const [jsonText, setJsonText] = useState("");
  const [configText, setConfigText] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  const load = () => {
    adminApi<Content>("/content")
      .then((data) => {
        setContent(data);
        setSections(
          Array.isArray(data.homepageSections?.draft)
            ? (data.homepageSections.draft as Section[])
            : [],
        );
        setBanners(Array.isArray(data.banners?.draft) ? (data.banners.draft as Banner[]) : []);
        setCampaigns(
          Array.isArray(data.campaigns?.draft) ? (data.campaigns.draft as Campaign[]) : [],
        );
        setBadges(Array.isArray(data.badges?.draft) ? (data.badges.draft as Badge[]) : []);
      })
      .catch((error: Error) => toast.error(error.message));
  };

  useEffect(load, []);

  useEffect(() => {
    if (tab === "navigation" || tab === "footer" || tab === "theme" || tab === "pageContent") {
      setJsonText(JSON.stringify(content[tab]?.draft ?? {}, null, 2));
    }
  }, [tab, content]);

  const save = async (key: string, value: unknown): Promise<boolean> => {
    setBusy(true);
    try {
      const document = await adminApi<Document>(`/content/${key}`, {
        method: "PATCH",
        body: JSON.stringify(value),
      });
      setContent((current) => ({ ...current, [key]: document }));
      toast.success("Draft saved");
      return true;
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save draft");
      return false;
    } finally {
      setBusy(false);
    }
  };

  const publish = async (key: string, value?: unknown) => {
    setBusy(true);
    try {
      if (value !== undefined) {
        const draft = await adminApi<Document>(`/content/${key}`, {
          method: "PATCH",
          body: JSON.stringify(value),
        });
        setContent((current) => ({ ...current, [key]: draft }));
      }
      const document = await adminApi<Document>(`/content/${key}/publish`, { method: "POST" });
      setContent((current) => ({ ...current, [key]: document }));
      toast.success("Published to storefront");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not publish");
    } finally {
      setBusy(false);
    }
  };

  const discard = async (key: string) => {
    setBusy(true);
    try {
      const document = await adminApi<Document>(`/content/${key}/discard`, { method: "POST" });
      setContent((current) => ({ ...current, [key]: document }));
      load();
      toast.success("Draft reset to published");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not discard draft");
    } finally {
      setBusy(false);
    }
  };

  const saveJson = async (key: string) => {
    try {
      await save(key, JSON.parse(jsonText));
    } catch {
      toast.error("Invalid JSON");
    }
  };

  const publishJson = async (key: string) => {
    try {
      await publish(key, JSON.parse(jsonText));
    } catch {
      toast.error("Invalid JSON");
    }
  };

  const updateSection = (index: number, patch: Partial<Section>) => {
    setSections((current) =>
      current.map((section, i) => (i === index ? { ...section, ...patch } : section)),
    );
  };

  const moveSection = (index: number, direction: -1 | 1) => {
    const next = [...sections];
    const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setSections(next.map((section, i) => ({ ...section, position: i + 1 })));
  };

  const removeSection = (index: number) => {
    setSections((current) =>
      current.filter((_, i) => i !== index).map((section, i) => ({ ...section, position: i + 1 })),
    );
  };

  const addSection = (type: string) => {
    setSections((current) => [...current, defaultSection(type, current.length + 1)]);
  };

  const saveSections = async (): Promise<boolean> => {
    const parsed = [...sections];
    for (const section of parsed) {
      const text = configText[section.id];
      if (!text) continue;
      try {
        section.config = JSON.parse(text);
      } catch {
        toast.error(`Invalid config JSON for ${section.title || section.type}`);
        return false;
      }
    }
    setSections(parsed);
    return save("homepageSections", parsed);
  };

  const preview = () => {
    window.open("/?preview=1", "_blank", "noopener,noreferrer");
  };

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-border bg-background p-4">
        <div>
          <h2 className="font-display text-lg font-bold">Website content</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Edit drafts, preview the storefront, then publish. Changes go live without a code
            deploy.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={preview}
            className="inline-flex h-9 items-center gap-2 rounded-sm border border-border px-3 text-xs font-semibold hover:border-brand hover:text-brand"
          >
            <Eye className="size-4" /> Preview draft
          </button>
          <button
            type="button"
            onClick={load}
            className="inline-flex h-9 items-center gap-2 rounded-sm border border-border px-3 text-xs font-semibold hover:border-brand hover:text-brand"
          >
            <RefreshCw className="size-4" /> Reload
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {tabs.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setTab(item.key)}
            className={`h-9 rounded-sm border px-3 text-xs font-semibold transition ${
              tab === item.key
                ? "border-brand bg-brand text-brand-foreground"
                : "border-border hover:border-brand hover:text-brand"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "homepageSections" && (
        <div className="grid gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <select
              onChange={(event) => {
                if (event.target.value) addSection(event.target.value);
                event.target.value = "";
              }}
              className={`${input} w-48`}
              defaultValue=""
            >
              <option value="">Add section…</option>
              {sectionTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => void saveSections()}
              disabled={busy}
              className="inline-flex h-9 items-center gap-2 rounded-sm bg-brand px-3 text-xs font-semibold text-brand-foreground disabled:opacity-60"
            >
              <Save className="size-4" /> Save draft
            </button>
            <button
              type="button"
              onClick={() => {
                void (async () => {
                  if (await saveSections()) await publish("homepageSections");
                })();
              }}
              disabled={busy}
              className="inline-flex h-9 items-center gap-2 rounded-sm border border-brand px-3 text-xs font-semibold text-brand disabled:opacity-60"
            >
              <Send className="size-4" /> Publish
            </button>
            <button
              type="button"
              onClick={() => void discard("homepageSections")}
              disabled={busy}
              className="inline-flex h-9 items-center gap-2 rounded-sm border border-border px-3 text-xs font-semibold disabled:opacity-60"
            >
              Discard
            </button>
          </div>

          {sections.map((section, index) => (
            <div key={section.id} className="rounded-md border border-border bg-background p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-sm bg-muted px-2 py-1 text-[10px] font-semibold uppercase tracking-wide">
                  {section.type}
                </span>
                <span className="text-xs font-semibold">{section.title || section.id}</span>
                <div className="ml-auto flex items-center gap-1">
                  <label className="mr-2 flex items-center gap-1 text-[11px]">
                    <input
                      type="checkbox"
                      checked={section.enabled !== false}
                      onChange={(event) => updateSection(index, { enabled: event.target.checked })}
                    />{" "}
                    Enabled
                  </label>
                  <button
                    type="button"
                    onClick={() => moveSection(index, -1)}
                    aria-label="Move up"
                    className="rounded-sm border border-border p-1.5 hover:border-brand hover:text-brand"
                  >
                    <ChevronUp className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveSection(index, 1)}
                    aria-label="Move down"
                    className="rounded-sm border border-border p-1.5 hover:border-brand hover:text-brand"
                  >
                    <ChevronDown className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeSection(index)}
                    aria-label="Remove section"
                    className="rounded-sm border border-border p-1.5 hover:border-sale hover:text-sale"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                <label className="grid gap-1 text-[11px] font-semibold">
                  Title
                  <input
                    value={section.title}
                    onChange={(event) => updateSection(index, { title: event.target.value })}
                    className={input}
                  />
                </label>
                <label className="grid gap-1 text-[11px] font-semibold">
                  Subtitle
                  <input
                    value={section.subtitle ?? ""}
                    onChange={(event) => updateSection(index, { subtitle: event.target.value })}
                    className={input}
                  />
                </label>
                <label className="grid gap-1 text-[11px] font-semibold">
                  Description
                  <input
                    value={section.description ?? ""}
                    onChange={(event) => updateSection(index, { description: event.target.value })}
                    className={input}
                  />
                </label>
              </div>
              <label className="mt-2 grid gap-1 text-[11px] font-semibold">
                Config (JSON)
                <textarea
                  value={configText[section.id] ?? JSON.stringify(section.config ?? {}, null, 2)}
                  onChange={(event) =>
                    setConfigText((current) => ({ ...current, [section.id]: event.target.value }))
                  }
                  rows={6}
                  spellCheck={false}
                  className="w-full rounded-sm border border-border bg-background px-2.5 py-2 font-mono text-[11px] outline-hidden focus:border-brand"
                />
              </label>
            </div>
          ))}
        </div>
      )}

      {tab === "banners" && (
        <div className="grid gap-3">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() =>
                setBanners((current) => [
                  ...current,
                  {
                    id: `banner-${Date.now()}`,
                    title: "",
                    enabled: true,
                    position: current.length + 1,
                  },
                ])
              }
              className="inline-flex h-9 items-center gap-2 rounded-sm bg-brand px-3 text-xs font-semibold text-brand-foreground"
            >
              <Plus className="size-4" /> Add banner
            </button>
            <button
              type="button"
              onClick={() => void save("banners", banners)}
              disabled={busy}
              className="inline-flex h-9 items-center gap-2 rounded-sm border border-brand px-3 text-xs font-semibold text-brand disabled:opacity-60"
            >
              <Save className="size-4" /> Save draft
            </button>
            <button
              type="button"
              onClick={() => void publish("banners", banners)}
              disabled={busy}
              className="inline-flex h-9 items-center gap-2 rounded-sm border border-border px-3 text-xs font-semibold disabled:opacity-60"
            >
              <Send className="size-4" /> Publish
            </button>
          </div>
          {banners.map((banner, index) => (
            <div
              key={banner.id}
              className="grid gap-2 rounded-md border border-border bg-background p-4 sm:grid-cols-2"
            >
              <label className="grid gap-1 text-[11px] font-semibold">
                Title
                <input
                  value={banner.title ?? ""}
                  onChange={(event) =>
                    setBanners((current) =>
                      current.map((item, i) =>
                        i === index ? { ...item, title: event.target.value } : item,
                      ),
                    )
                  }
                  className={input}
                />
              </label>
              <label className="grid gap-1 text-[11px] font-semibold">
                Subtitle
                <input
                  value={banner.subtitle ?? ""}
                  onChange={(event) =>
                    setBanners((current) =>
                      current.map((item, i) =>
                        i === index ? { ...item, subtitle: event.target.value } : item,
                      ),
                    )
                  }
                  className={input}
                />
              </label>
              <label className="grid gap-1 text-[11px] font-semibold">
                Link
                <input
                  value={banner.link ?? ""}
                  onChange={(event) =>
                    setBanners((current) =>
                      current.map((item, i) =>
                        i === index ? { ...item, link: event.target.value } : item,
                      ),
                    )
                  }
                  className={input}
                />
              </label>
              <label className="grid gap-1 text-[11px] font-semibold">
                Button text
                <input
                  value={banner.linkText ?? ""}
                  onChange={(event) =>
                    setBanners((current) =>
                      current.map((item, i) =>
                        i === index ? { ...item, linkText: event.target.value } : item,
                      ),
                    )
                  }
                  className={input}
                />
              </label>
              <div className="sm:col-span-2">
                <p className="mb-1 text-[11px] font-semibold">Image</p>
                <MediaImagePicker
                  value={banner.image ?? ""}
                  onChange={(value) =>
                    setBanners((current) =>
                      current.map((item, i) =>
                        i === index ? { ...item, image: String(value) } : item,
                      ),
                    )
                  }
                />
              </div>
              <div className="flex items-center gap-3 sm:col-span-2">
                <label className="flex items-center gap-1 text-[11px]">
                  <input
                    type="checkbox"
                    checked={banner.enabled !== false}
                    onChange={(event) =>
                      setBanners((current) =>
                        current.map((item, i) =>
                          i === index ? { ...item, enabled: event.target.checked } : item,
                        ),
                      )
                    }
                  />{" "}
                  Enabled
                </label>
                <button
                  type="button"
                  onClick={() => setBanners((current) => current.filter((_, i) => i !== index))}
                  className="ml-auto inline-flex items-center gap-1 text-[11px] text-sale"
                >
                  <X className="size-3.5" /> Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "campaigns" && (
        <div className="grid gap-3">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() =>
                setCampaigns((current) => [
                  ...current,
                  { id: `campaign-${Date.now()}`, name: "", message: "", enabled: true },
                ])
              }
              className="inline-flex h-9 items-center gap-2 rounded-sm bg-brand px-3 text-xs font-semibold text-brand-foreground"
            >
              <Plus className="size-4" /> Add campaign
            </button>
            <button
              type="button"
              onClick={() => void save("campaigns", campaigns)}
              disabled={busy}
              className="inline-flex h-9 items-center gap-2 rounded-sm border border-brand px-3 text-xs font-semibold text-brand disabled:opacity-60"
            >
              <Save className="size-4" /> Save draft
            </button>
            <button
              type="button"
              onClick={() => void publish("campaigns", campaigns)}
              disabled={busy}
              className="inline-flex h-9 items-center gap-2 rounded-sm border border-border px-3 text-xs font-semibold disabled:opacity-60"
            >
              <Send className="size-4" /> Publish
            </button>
          </div>
          {campaigns.map((campaign, index) => (
            <div
              key={campaign.id}
              className="grid gap-2 rounded-md border border-border bg-background p-4 sm:grid-cols-2"
            >
              <label className="grid gap-1 text-[11px] font-semibold">
                Name
                <input
                  value={campaign.name ?? ""}
                  onChange={(event) =>
                    setCampaigns((current) =>
                      current.map((item, i) =>
                        i === index ? { ...item, name: event.target.value } : item,
                      ),
                    )
                  }
                  className={input}
                />
              </label>
              <label className="grid gap-1 text-[11px] font-semibold sm:col-span-2">
                Message
                <input
                  value={campaign.message ?? ""}
                  onChange={(event) =>
                    setCampaigns((current) =>
                      current.map((item, i) =>
                        i === index ? { ...item, message: event.target.value } : item,
                      ),
                    )
                  }
                  className={input}
                />
              </label>
              <label className="grid gap-1 text-[11px] font-semibold">
                Link text
                <input
                  value={campaign.linkText ?? ""}
                  onChange={(event) =>
                    setCampaigns((current) =>
                      current.map((item, i) =>
                        i === index ? { ...item, linkText: event.target.value } : item,
                      ),
                    )
                  }
                  className={input}
                />
              </label>
              <label className="grid gap-1 text-[11px] font-semibold">
                Link URL
                <input
                  value={campaign.link ?? ""}
                  onChange={(event) =>
                    setCampaigns((current) =>
                      current.map((item, i) =>
                        i === index ? { ...item, link: event.target.value } : item,
                      ),
                    )
                  }
                  className={input}
                />
              </label>
              <label className="grid gap-1 text-[11px] font-semibold">
                Starts at
                <input
                  type="datetime-local"
                  value={campaign.startsAt?.slice(0, 16) ?? ""}
                  onChange={(event) =>
                    setCampaigns((current) =>
                      current.map((item, i) =>
                        i === index ? { ...item, startsAt: event.target.value } : item,
                      ),
                    )
                  }
                  className={input}
                />
              </label>
              <label className="grid gap-1 text-[11px] font-semibold">
                Ends at
                <input
                  type="datetime-local"
                  value={campaign.endsAt?.slice(0, 16) ?? ""}
                  onChange={(event) =>
                    setCampaigns((current) =>
                      current.map((item, i) =>
                        i === index ? { ...item, endsAt: event.target.value } : item,
                      ),
                    )
                  }
                  className={input}
                />
              </label>
              <div className="flex items-center gap-3 sm:col-span-2">
                <label className="flex items-center gap-1 text-[11px]">
                  <input
                    type="checkbox"
                    checked={campaign.enabled !== false}
                    onChange={(event) =>
                      setCampaigns((current) =>
                        current.map((item, i) =>
                          i === index ? { ...item, enabled: event.target.checked } : item,
                        ),
                      )
                    }
                  />{" "}
                  Enabled
                </label>
                <button
                  type="button"
                  onClick={() => setCampaigns((current) => current.filter((_, i) => i !== index))}
                  className="ml-auto inline-flex items-center gap-1 text-[11px] text-sale"
                >
                  <X className="size-3.5" /> Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "badges" && (
        <div className="grid gap-3">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() =>
                setBadges((current) => [
                  ...current,
                  { id: `badge-${Date.now()}`, label: "", tone: "brand", enabled: true },
                ])
              }
              className="inline-flex h-9 items-center gap-2 rounded-sm bg-brand px-3 text-xs font-semibold text-brand-foreground"
            >
              <Plus className="size-4" /> Add badge
            </button>
            <button
              type="button"
              onClick={() => void save("badges", badges)}
              disabled={busy}
              className="inline-flex h-9 items-center gap-2 rounded-sm border border-brand px-3 text-xs font-semibold text-brand disabled:opacity-60"
            >
              <Save className="size-4" /> Save draft
            </button>
            <button
              type="button"
              onClick={() => void publish("badges", badges)}
              disabled={busy}
              className="inline-flex h-9 items-center gap-2 rounded-sm border border-border px-3 text-xs font-semibold disabled:opacity-60"
            >
              <Send className="size-4" /> Publish
            </button>
          </div>
          <div className="grid gap-2">
            {badges.map((badge, index) => (
              <div
                key={badge.id}
                className="flex flex-wrap items-center gap-2 rounded-md border border-border bg-background p-3"
              >
                <input
                  value={badge.label}
                  onChange={(event) =>
                    setBadges((current) =>
                      current.map((item, i) =>
                        i === index ? { ...item, label: event.target.value } : item,
                      ),
                    )
                  }
                  placeholder="Label"
                  className={`${input} w-48`}
                />
                <select
                  value={badge.tone}
                  onChange={(event) =>
                    setBadges((current) =>
                      current.map((item, i) =>
                        i === index ? { ...item, tone: event.target.value } : item,
                      ),
                    )
                  }
                  className={`${input} w-32`}
                >
                  <option value="brand">Brand</option>
                  <option value="sale">Sale</option>
                  <option value="sky">Sky</option>
                </select>
                <label className="flex items-center gap-1 text-[11px]">
                  <input
                    type="checkbox"
                    checked={badge.enabled !== false}
                    onChange={(event) =>
                      setBadges((current) =>
                        current.map((item, i) =>
                          i === index ? { ...item, enabled: event.target.checked } : item,
                        ),
                      )
                    }
                  />{" "}
                  Enabled
                </label>
                <button
                  type="button"
                  onClick={() => setBadges((current) => current.filter((_, i) => i !== index))}
                  className="ml-auto text-sale"
                  aria-label="Remove badge"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "pageContent" && (
        <p className="text-[11px] text-muted-foreground">
          Optional overrides keyed by page: about, contact, faqs, storeLocator, help. Each accepts a
          title/intro plus page-specific fields; hidden fields keep the built-in copy.
        </p>
      )}

      {tab !== "homepageSections" &&
        tab !== "banners" &&
        tab !== "campaigns" &&
        tab !== "badges" && (
          <div className="grid gap-3">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => void saveJson(tab)}
                disabled={busy}
                className="inline-flex h-9 items-center gap-2 rounded-sm bg-brand px-3 text-xs font-semibold text-brand-foreground disabled:opacity-60"
              >
                <Save className="size-4" /> Save draft
              </button>
              <button
                type="button"
                onClick={() => void publishJson(tab)}
                disabled={busy}
                className="inline-flex h-9 items-center gap-2 rounded-sm border border-brand px-3 text-xs font-semibold text-brand disabled:opacity-60"
              >
                <Send className="size-4" /> Publish
              </button>
              <button
                type="button"
                onClick={() => void discard(tab)}
                disabled={busy}
                className="inline-flex h-9 items-center gap-2 rounded-sm border border-border px-3 text-xs font-semibold disabled:opacity-60"
              >
                Discard
              </button>
            </div>
            <textarea
              value={jsonText}
              onChange={(event) => setJsonText(event.target.value)}
              rows={22}
              spellCheck={false}
              className="w-full rounded-md border border-border bg-background px-3 py-3 font-mono text-[11px] outline-hidden focus:border-brand"
            />
            <p className="text-[11px] text-muted-foreground">
              Published: {content[tab]?.publishedAt || "not published yet"}
            </p>
          </div>
        )}
    </div>
  );
}
