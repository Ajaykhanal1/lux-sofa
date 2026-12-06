"use client";

import { useEffect, useState } from "react";
import { Copy, Image as ImageIcon, Trash2, Upload, X } from "lucide-react";
import { toast } from "sonner";
import { adminApi } from "@/lib/adminApi";

type Media = { id?: string; name?: string; url?: string; createdAt?: string; readonly?: boolean };

function normalizeMedia(item: Media) {
  const url = typeof item?.url === "string" ? item.url : "";
  const name = typeof item?.name === "string" && item.name ? item.name : url.split("/").pop() || "";
  const id = typeof item?.id === "string" && item.id ? item.id : "";
  return {
    id,
    name,
    url,
    createdAt: typeof item?.createdAt === "string" ? item.createdAt : "",
    readonly: !!item?.readonly,
  };
}

const uniqueMedia = (media: Media[]) => [
  ...new Map(
    (Array.isArray(media) ? media : [])
      .map(normalizeMedia)
      .filter((item) => item.url)
      .map((item) => [item.url, item]),
  ).values(),
];

export function AdminMedia() {
  const [items, setItems] = useState<Media[]>([]);
  const [query, setQuery] = useState("");
  const [preview, setPreview] = useState<Media | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [brokenImages, setBrokenImages] = useState<Set<string>>(() => new Set());

  const load = async () => {
    const media = await adminApi<Media[]>("/media");
    const unique = uniqueMedia(media);
    setItems(unique);
    return unique;
  };

  useEffect(() => {
    void load().catch((e: Error) => toast.error(e.message));
  }, []);

  const upload = async (files: FileList | null) => {
    const selectedFiles = Array.from(files ?? []);
    if (!selectedFiles.length) return;
    setBusy(true);
    try {
      const uploaded = [];
      for (const file of selectedFiles) {
        const body = new FormData();
        body.append("file", file);
        uploaded.push(
          normalizeMedia(await adminApi<Media>("/media/upload", { method: "POST", body })),
        );
      }
      setQuery("");
      const refreshed = await load();
      const refreshedUrls = new Set(refreshed.map((item) => item.url));
      const missing = uploaded.filter((item) => !item.url || !refreshedUrls.has(item.url));
      if (missing.length) {
        throw new Error(
          "Upload saved response missing from refreshed media list. Refresh and try again.",
        );
      }
      toast.success(
        `${selectedFiles.length} file${selectedFiles.length === 1 ? "" : "s"} uploaded`,
      );
    } catch (e) {
      if (e instanceof Error) console.error("Media upload or library refresh failed", e);
      toast.error((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id?: string) => {
    if (!id) return;
    if (!window.confirm("Delete this file?")) return;
    try {
      await adminApi(`/media/${encodeURIComponent(id)}`, { method: "DELETE" });
      toast.success("File deleted");
      setSelected((ids) => ids.filter((v) => v !== id));
      setPreview(null);
      void load().catch((e: Error) => toast.error(e.message));
    } catch (e) {
      toast.error((e as Error).message);
    }
  };

  const removeSelected = async () => {
    const ids = selected.filter(Boolean);
    if (!ids.length || !window.confirm(`Delete ${ids.length} files?`)) return;
    for (const id of ids) {
      await adminApi(`/media/${encodeURIComponent(id)}`, { method: "DELETE" }).catch(() => {});
    }
    setSelected([]);
    toast.success("Files deleted");
    void load().catch((e: Error) => toast.error(e.message));
  };

  const q = query.trim().toLowerCase();
  const list = items.filter((m) => !q || (m.name ?? "").toLowerCase().includes(q));

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold">Media library</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            {items.length} file{items.length === 1 ? "" : "s"} in the library.
          </p>
        </div>
        <label className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-sm bg-brand px-4 text-xs font-semibold text-brand-foreground transition hover:opacity-90">
          {busy ? (
            "UploadingÃ¢â‚¬Â¦"
          ) : (
            <>
              <Upload className="size-4" /> Upload files
            </>
          )}
          <input
            type="file"
            multiple
            accept="image/*,video/*,.pdf,.doc,.docx"
            disabled={busy}
            className="hidden"
            onChange={(e) => {
              void upload(e.target.files);
              e.currentTarget.value = "";
            }}
          />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <input
          aria-label="Search media"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search filesÃ¢â‚¬Â¦"
          className="h-9 w-64 rounded-sm border border-border bg-background px-2.5 text-xs outline-hidden focus:border-brand"
        />
        {selected.length > 0 && (
          <button
            type="button"
            onClick={() => void removeSelected()}
            className="h-9 rounded-sm border border-sale px-3 text-xs font-semibold text-sale hover:bg-sale/5"
          >
            Delete selected ({selected.length})
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {list.map((m, index) => {
          const url = m.url || "";
          const name = m.name || url.split("/").pop() || "file";
          const imagePath = `${name} ${url.split(/[?#]/, 1)[0]}`;
          const itemKey = m.id || url || `${name}-${index}`;

          return (
            <div
              key={itemKey}
              className="group relative rounded-md border border-border bg-background p-2"
            >
              <button
                type="button"
                onClick={() => setPreview({ ...m, name, url })}
                className="flex h-28 w-full items-center justify-center overflow-hidden rounded-sm bg-muted"
              >
                {/\.(avif|png|jpe?g|gif|svg|webp)$/i.test(imagePath) &&
                url &&
                !brokenImages.has(url) ? (
                  <img
                    src={url}
                    alt={name}
                    className="size-full object-cover"
                    onLoad={(e) => {
                      const img = e.currentTarget;
                      if (img.naturalWidth <= 1 || img.naturalHeight <= 1)
                        setBrokenImages((current) => new Set(current).add(url));
                    }}
                    onError={() => setBrokenImages((current) => new Set(current).add(url))}
                  />
                ) : (
                  <ImageIcon className="size-8 text-muted-foreground" />
                )}
              </button>
              <p className="mt-2 truncate text-[10px] font-semibold" title={name}>
                {name}
              </p>
              {!m.readonly && (
                <input
                  type="checkbox"
                  aria-label={`Select ${name}`}
                  checked={!!m.id && selected.includes(m.id)}
                  onChange={(e) => {
                    if (!m.id) return;
                    setSelected((ids) =>
                      e.target.checked ? [...ids, m.id!] : ids.filter((id) => id !== m.id),
                    );
                  }}
                  className="absolute top-3 left-3 size-4 accent-[var(--brand)]"
                />
              )}
            </div>
          );
        })}
      </div>
      {!list.length && (
        <p className="rounded-md border border-dashed border-border py-16 text-center text-sm text-muted-foreground">
          No files yet.
        </p>
      )}

      {preview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="File preview"
            className="w-full max-w-lg rounded-md border border-border bg-background p-4"
          >
            <div className="flex items-center justify-between">
              <p className="truncate text-xs font-semibold">{preview.name}</p>
              <button type="button" onClick={() => setPreview(null)} aria-label="Close">
                <X className="size-5 text-muted-foreground" />
              </button>
            </div>
            <img
              src={preview.url}
              alt={preview.name}
              className="mt-3 max-h-80 w-full rounded-sm bg-muted object-contain"
            />
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  void navigator.clipboard?.writeText(`${location.origin}${preview.url}`);
                  toast.success("URL copied");
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-border px-3 text-xs font-semibold hover:border-brand"
              >
                <Copy className="size-3.5" /> Copy URL
              </button>
              {!preview.readonly && (
                <button
                  type="button"
                  onClick={() => void remove(preview.id)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-sale px-3 text-xs font-semibold text-sale hover:bg-sale/5"
                >
                  <Trash2 className="size-3.5" /> Delete
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
