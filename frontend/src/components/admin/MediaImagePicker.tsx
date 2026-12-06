"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Check, Image, ImageOff, X } from "lucide-react";
import { adminApi } from "@/lib/adminApi";

type Media = { id?: string; name?: string; url?: string; readonly?: boolean };

function safeMedia(item: Media) {
  const url = typeof item?.url === "string" ? item.url : "";
  const name = typeof item?.name === "string" && item.name ? item.name : url.split("/").pop() || "";
  return { id: typeof item?.id === "string" ? item.id : "", name, url, readonly: !!item?.readonly };
}

export function MediaImagePicker({
  value,
  multiple = false,
  onChange,
}: {
  value: string | string[];
  multiple?: boolean;
  onChange: (value: string | string[]) => void;
}) {
  const [items, setItems] = useState<ReturnType<typeof safeMedia>[]>([]);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [brokenImages, setBrokenImages] = useState<Set<string>>(() => new Set());
  const selected = Array.isArray(value) ? value : value ? [value] : [];

  useEffect(() => {
    if (open) {
      setLoading(true);
      setError("");
      adminApi<Media[]>("/media")
        .then((media) => {
          const clean = (Array.isArray(media) ? media : []).map(safeMedia).filter((m) => m.url);
          setItems([...new Map(clean.map((m) => [m.url, m])).values()]);
          setBrokenImages(new Set());
        })
        .catch((e: Error) => {
          setItems([]);
          setError(e.message);
        })
        .finally(() => setLoading(false));
    }
  }, [open]);

  const images = items.filter((item) => {
    const path = (item.url || item.name).split(/[?#]/, 1)[0];
    return /\.(avif|gif|jpe?g|png|svg|webp)$/i.test(path);
  });
  const q = query.trim().toLowerCase();
  const filtered = images
    .filter(
      (item) => !q || item.name.toLowerCase().includes(q) || item.url.toLowerCase().includes(q),
    )
    .sort((a, b) => Number(!!a.readonly) - Number(!!b.readonly));

  const begin = () => {
    setDraft(selected);
    setOpen(true);
  };
  const choose = (url: string) => {
    if (!multiple) {
      onChange(url);
      setOpen(false);
      return;
    }
    setDraft((current) =>
      current.includes(url)
        ? current.filter((selectedUrl) => selectedUrl !== url)
        : [...current, url],
    );
  };

  return (
    <div className="grid gap-2">
      {!!selected.length && (
        <div className="flex flex-wrap gap-2">
          {selected.map((url) => (
            <div key={url} className="group relative">
              {brokenImages.has(url) ? (
                <span
                  className="flex size-14 items-center justify-center rounded-sm border border-border bg-muted text-muted-foreground"
                  aria-label="Image unavailable"
                >
                  <ImageOff className="size-5" />
                </span>
              ) : (
                <img
                  src={url}
                  alt="Selected product"
                  className="size-14 rounded-sm border border-border object-cover"
                  onError={() => setBrokenImages((current) => new Set(current).add(url))}
                />
              )}
              <button
                type="button"
                onClick={() => onChange(multiple ? selected.filter((item) => item !== url) : "")}
                aria-label="Remove selected image"
                className="absolute -top-1.5 -right-1.5 rounded-full bg-background p-0.5 text-muted-foreground shadow hover:text-sale"
              >
                <X className="size-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
      <button
        type="button"
        onClick={begin}
        className="inline-flex h-9 items-center justify-center gap-2 rounded-sm border border-border px-3 text-xs font-semibold hover:border-brand"
      >
        <Image className="size-4" />
        {multiple
          ? selected.length
            ? "Choose more images"
            : "Choose images from media library"
          : selected.length
            ? "Choose another image"
            : "Choose from media library"}
      </button>

      {open &&
        createPortal(
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4">
            <section
              role="dialog"
              aria-modal="true"
              aria-label={multiple ? "Choose product images" : "Choose an image"}
              className="grid max-h-[90vh] w-full max-w-6xl grid-rows-[auto_auto_1fr_auto] gap-4 overflow-hidden rounded-md border border-border bg-background p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-base font-semibold">
                  {multiple ? "Choose product images" : "Choose an image"}
                </h3>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close image picker"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="size-5" />
                </button>
              </div>
              <input
                aria-label="Search images"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search project imagesâ€¦"
                className="h-9 rounded-sm border border-border bg-background px-3 text-xs outline-hidden focus:border-brand"
              />
              <div className="grid grid-cols-2 content-start gap-4 overflow-y-auto sm:grid-cols-3 lg:grid-cols-4">
                {filtered.map((item, index) => {
                  const isSelected = draft.includes(item.url);
                  const broken = brokenImages.has(item.url);
                  return (
                    <button
                      key={item.url || item.id || `${item.name}-${index}`}
                      type="button"
                      onClick={() => choose(item.url)}
                      className={`relative rounded-md border bg-background text-left transition ${isSelected ? "border-brand ring-2 ring-brand/30" : "border-border hover:border-brand"}`}
                    >
                      {broken ? (
                        <span
                          className="flex h-40 w-full items-center justify-center rounded-t-md bg-muted text-muted-foreground sm:h-48"
                          aria-label="Image unavailable"
                        >
                          <ImageOff className="size-8" />
                        </span>
                      ) : (
                        <img
                          src={item.url}
                          alt={item.name}
                          loading="lazy"
                          className="block h-40 w-full rounded-t-md bg-muted object-contain sm:h-48"
                          onLoad={(e) => {
                            const img = e.currentTarget;
                            if (img.naturalWidth <= 1 || img.naturalHeight <= 1)
                              setBrokenImages((c) => new Set(c).add(item.url));
                          }}
                          onError={() => setBrokenImages((c) => new Set(c).add(item.url))}
                        />
                      )}
                      {multiple && isSelected && (
                        <Check className="absolute top-2 right-2 size-5 rounded-full bg-brand p-0.5 text-brand-foreground" />
                      )}
                      <span className="block truncate px-3 py-2 text-xs" title={item.name}>
                        {item.name}
                      </span>
                    </button>
                  );
                })}
                {loading && (
                  <p className="col-span-full py-12 text-center text-sm text-muted-foreground">
                    Loading imagesâ€¦
                  </p>
                )}
                {!loading && error && (
                  <p className="col-span-full py-12 text-center text-sm text-sale">
                    Could not load images: {error}
                  </p>
                )}
                {!loading && !error && !filtered.length && (
                  <p className="col-span-full py-12 text-center text-sm text-muted-foreground">
                    No images found.
                  </p>
                )}
              </div>
              {multiple ? (
                <div className="flex items-center justify-between border-t border-border pt-3">
                  <span className="text-xs text-muted-foreground">{draft.length} selected</span>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(draft);
                      setOpen(false);
                    }}
                    className="h-9 rounded-sm bg-brand px-4 text-xs font-semibold text-brand-foreground"
                  >
                    Use selected images
                  </button>
                </div>
              ) : (
                <div />
              )}
            </section>
          </div>,
          document.body,
        )}
    </div>
  );
}
