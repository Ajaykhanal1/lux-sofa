"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { format, isValid, parseISO } from "date-fns";
import { CalendarDays, ChevronLeft, ChevronRight, Pencil, Plus, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { MediaImagePicker } from "./MediaImagePicker";
import { adminApi, rowKey } from "@/lib/adminApi";

export type Row = Record<string, unknown>;
export type Field = {
  key: string;
  label: string;
  type?:
    | "text"
    | "number"
    | "textarea"
    | "select"
    | "tags"
    | "boolean"
    | "json"
    | "date"
    | "image"
    | "images";
  options?: string[];
  placeholder?: string;
  required?: boolean;
};
export type Column = { key: string; label: string; render?: (row: Row) => ReactNode };

const inputClass =
  "h-9 w-full rounded-sm border border-border bg-background px-2.5 text-xs outline-hidden focus:border-brand";

export function ResourceManager({
  resource,
  title,
  description,
  columns,
  fields,
  pageSize = 10,
  addLabel = "Add new",
  fromRow,
  toPayload,
  bulkDelete = false,
  filters = [],
  extraActions,
}: {
  resource: string;
  title: string;
  description?: string;
  columns: Column[];
  fields: Field[];
  pageSize?: number;
  addLabel?: string;
  fromRow?: (row: Row) => Row;
  toPayload?: (form: Row) => Row;
  bulkDelete?: boolean;
  filters?: { key: string; label: string; options: string[] }[];
  extraActions?: (row: Row, reload: () => void) => ReactNode;
}) {
  const [rows, setRows] = useState<Row[]>([]);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const [editing, setEditing] = useState<Row | "new" | null>(null);
  const [form, setForm] = useState<Row>({});
  const [busy, setBusy] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [filterValues, setFilterValues] = useState<Record<string, string>>({});

  const load = () => {
    setError("");
    adminApi<Row[]>(`/${resource}`)
      .then((data) => setRows(Array.isArray(data) ? data : []))
      .catch((e: Error) => setError(e.message));
  };

  useEffect(load, [resource]);

  const q = query.trim().toLowerCase();
  const list = rows.filter(
    (r) =>
      (!q || JSON.stringify(r).toLowerCase().includes(q)) &&
      filters.every((f) => !filterValues[f.key] || String(r[f.key]) === filterValues[f.key]),
  );
  const pageCount = Math.max(1, Math.ceil(list.length / pageSize));
  const current = Math.min(page, pageCount - 1);
  const visible = list.slice(current * pageSize, (current + 1) * pageSize);

  const openForm = (row?: Row) => {
    const source = fromRow ? fromRow(row || {}) : row || {};
    setForm(Object.fromEntries(fields.map((f) => [f.key, source[f.key] ?? ""])));
    setEditing(row || "new");
  };

  const save = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const payload: Row = {};
      for (const f of fields) {
        let value = form[f.key];
        if (f.type === "number") value = Number(value) || 0;
        if (f.type === "tags") {
          value = String(value || "")
            .split(",")
            .map((v) => v.trim())
            .filter(Boolean);
        }
        if (f.type === "json") {
          try {
            value = JSON.parse(String(value || "{}"));
          } catch {
            throw new Error(`${f.label} must be valid JSON`);
          }
        }
        if (f.type === "boolean") value = !!value;
        payload[f.key] = value;
      }
      const finalPayload = toPayload ? toPayload(payload) : payload;
      const isNew = editing === "new";
      const path = isNew
        ? `/${resource}`
        : `/${resource}/${encodeURIComponent(rowKey(editing as Row))}`;
      await adminApi(path, {
        method: isNew ? "POST" : "PATCH",
        body: JSON.stringify(finalPayload),
      });
      toast.success(isNew ? "Created" : "Saved");
      setEditing(null);
      setPage(0);
      load();
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const remove = async (row: Row) => {
    if (!window.confirm(`Delete "${row.title ?? row.name ?? rowKey(row)}"?`)) return;
    try {
      await adminApi(`/${resource}/${encodeURIComponent(rowKey(row))}`, { method: "DELETE" });
      toast.success("Deleted");
      load();
    } catch (e) {
      toast.error((e as Error).message);
    }
  };

  const removeSelected = async () => {
    if (!selected.length || !window.confirm(`Delete ${selected.length} selected items?`)) return;
    try {
      for (const id of selected) {
        await adminApi(`/${resource}/${encodeURIComponent(id)}`, { method: "DELETE" });
      }
      setSelected([]);
      toast.success(`Deleted ${selected.length} items`);
      load();
    } catch (e) {
      toast.error((e as Error).message);
    }
  };

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold">{title}</h2>
          {description && <p className="mt-1 text-xs text-muted-foreground">{description}</p>}
        </div>
        <button
          type="button"
          onClick={() => openForm()}
          className="inline-flex h-9 items-center gap-1.5 rounded-sm bg-brand px-4 text-xs font-semibold text-brand-foreground transition hover:opacity-90"
        >
          <Plus className="size-4" /> {addLabel}
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <input
          aria-label={`Search ${title}`}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(0);
          }}
          placeholder={`Search ${title.toLowerCase()}…`}
          className={`${inputClass} w-64`}
        />
        {filters.map((f) => (
          <select
            key={f.key}
            aria-label={f.label}
            value={filterValues[f.key] || ""}
            onChange={(e) => setFilterValues((v) => ({ ...v, [f.key]: e.target.value }))}
            className={inputClass}
          >
            <option value="">All {f.label.toLowerCase()}</option>
            {f.options.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        ))}
        <span className="text-[11px] text-muted-foreground">
          {list.length} item{list.length === 1 ? "" : "s"}
        </span>
        {bulkDelete && selected.length > 0 && (
          <button
            type="button"
            onClick={() => void removeSelected()}
            className="h-9 rounded-sm border border-sale px-3 text-xs font-semibold text-sale transition hover:bg-sale/5"
          >
            Delete selected ({selected.length})
          </button>
        )}
      </div>

      {error && (
        <p className="rounded-sm border border-sale/30 bg-sale/5 p-3 text-xs text-sale">
          {error}. Start the backend API (`npm run dev -w backend`) to manage this data.
        </p>
      )}

      <div className="overflow-x-auto rounded-md border border-border bg-background">
        <table className="w-full min-w-[640px] text-left text-xs">
          <thead className="border-b border-border bg-muted/50 text-[10px] uppercase tracking-wider text-muted-foreground">
            <tr>
              {bulkDelete && <th className="w-8 px-3 py-3" />}
              {columns.map((c) => (
                <th key={c.key} className="px-4 py-3 font-semibold">
                  {c.label}
                </th>
              ))}
              <th className="px-4 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {visible.map((row) => (
              <tr key={rowKey(row)} className="hover:bg-muted/30">
                {bulkDelete && (
                  <td className="px-3 py-3">
                    <input
                      type="checkbox"
                      aria-label={`Select ${rowKey(row)}`}
                      checked={selected.includes(rowKey(row))}
                      onChange={(e) =>
                        setSelected((ids) =>
                          e.target.checked
                            ? [...ids, rowKey(row)]
                            : ids.filter((id) => id !== rowKey(row)),
                        )
                      }
                      className="size-3.5 accent-[var(--brand)]"
                    />
                  </td>
                )}
                {columns.map((c) => (
                  <td key={c.key} className="max-w-72 truncate px-4 py-3">
                    {c.render ? c.render(row) : String(row[c.key] ?? "—")}
                  </td>
                ))}
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1">
                    {extraActions?.(row, load)}
                    <button
                      type="button"
                      onClick={() => openForm(row)}
                      aria-label={`Edit ${rowKey(row)}`}
                      className="inline-flex size-7 items-center justify-center rounded-sm border border-border text-muted-foreground transition hover:border-brand hover:text-brand"
                    >
                      <Pencil className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void remove(row)}
                      aria-label={`Delete ${rowKey(row)}`}
                      className="inline-flex size-7 items-center justify-center rounded-sm border border-border text-muted-foreground transition hover:border-sale hover:text-sale"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!visible.length && !error && (
          <p className="px-4 py-16 text-center text-sm text-muted-foreground">Nothing here yet.</p>
        )}
      </div>

      {pageCount > 1 && (
        <div className="flex items-center justify-center gap-1.5">
          <button
            type="button"
            onClick={() => setPage(current - 1)}
            disabled={current === 0}
            aria-label="Previous page"
            className="flex size-8 items-center justify-center rounded-sm border border-border bg-background transition hover:border-brand hover:text-brand disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronLeft className="size-4" />
          </button>
          {Array.from({ length: pageCount }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setPage(i)}
              aria-current={i === current ? "page" : undefined}
              className={`h-8 min-w-8 rounded-sm border px-2 text-xs font-semibold transition ${
                i === current
                  ? "border-brand bg-brand text-brand-foreground"
                  : "border-border bg-background hover:border-brand hover:text-brand"
              }`}
            >
              {i + 1}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPage(current + 1)}
            disabled={current >= pageCount - 1}
            aria-label="Next page"
            className="flex size-8 items-center justify-center rounded-sm border border-border bg-background transition hover:border-brand hover:text-brand disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={(e) => void save(e)}
            role="dialog"
            aria-modal="true"
            aria-label={editing === "new" ? title : `Edit ${title}`}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-md border border-border bg-background p-5 shadow-card"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">
                {editing === "new"
                  ? `New ${title.replace(/s$/, "")}`
                  : `Edit ${title.replace(/s$/, "")}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                aria-label="Close"
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {fields.map((f) => (
                <label
                  key={f.key}
                  className={`grid gap-1 text-xs font-semibold ${f.type === "textarea" || f.type === "json" ? "sm:col-span-2" : ""}`}
                >
                  {f.label}
                  {f.type === "textarea" || f.type === "json" ? (
                    <textarea
                      rows={f.type === "json" ? 6 : 4}
                      value={
                        f.type === "json"
                          ? JSON.stringify(form[f.key] ?? {}, null, 2)
                          : String(form[f.key] ?? "")
                      }
                      onChange={(e) => setForm((v) => ({ ...v, [f.key]: e.target.value }))}
                      placeholder={f.placeholder}
                      className={`${inputClass} h-auto py-2`}
                      required={f.required}
                    />
                  ) : f.type === "select" ? (
                    <select
                      value={String(form[f.key] ?? "")}
                      onChange={(e) => setForm((v) => ({ ...v, [f.key]: e.target.value }))}
                      className={inputClass}
                    >
                      {(f.options || []).map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  ) : f.type === "date" ? (
                    <DatePickerField
                      value={String(form[f.key] ?? "")}
                      placeholder={f.placeholder}
                      onChange={(value) => setForm((v) => ({ ...v, [f.key]: value }))}
                    />
                  ) : f.type === "image" || f.type === "images" ? (
                    <MediaImagePicker
                      value={
                        f.type === "images"
                          ? Array.isArray(form[f.key])
                            ? (form[f.key] as string[])
                            : []
                          : String(form[f.key] ?? "")
                      }
                      multiple={f.type === "images"}
                      onChange={(value) => setForm((v) => ({ ...v, [f.key]: value }))}
                    />
                  ) : f.type === "boolean" ? (
                    <input
                      type="checkbox"
                      checked={!!form[f.key]}
                      onChange={(e) => setForm((v) => ({ ...v, [f.key]: e.target.checked }))}
                      className="size-4 accent-[var(--brand)]"
                    />
                  ) : (
                    <input
                      type={f.type === "number" ? "number" : "text"}
                      value={
                        Array.isArray(form[f.key])
                          ? (form[f.key] as string[]).join(", ")
                          : String(form[f.key] ?? "")
                      }
                      onChange={(e) => setForm((v) => ({ ...v, [f.key]: e.target.value }))}
                      placeholder={f.placeholder}
                      className={inputClass}
                      required={f.required}
                    />
                  )}
                </label>
              ))}
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="h-9 rounded-sm border border-border px-4 text-xs font-semibold transition hover:border-brand"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={busy}
                className="h-9 rounded-sm bg-brand px-5 text-xs font-semibold text-brand-foreground transition hover:opacity-90 disabled:opacity-50"
              >
                {busy ? "Saving…" : "Save"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

function DatePickerField({
  value,
  placeholder,
  onChange,
}: {
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const parsed = value ? parseISO(value) : undefined;
  const date = parsed && isValid(parsed) ? parsed : undefined;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          className="h-9 w-full justify-between text-left text-xs font-normal"
        >
          {date ? (
            format(date, "PPP")
          ) : (
            <span className="text-muted-foreground">{placeholder || "Pick a date"}</span>
          )}
          <CalendarDays className="size-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto p-0">
        <Calendar
          mode="single"
          selected={date}
          onSelect={(selected) => {
            onChange(selected ? format(selected, "yyyy-MM-dd") : "");
            setOpen(false);
          }}
          defaultMonth={date}
        />
        {date && (
          <div className="border-t border-border p-2">
            <button
              type="button"
              onClick={() => {
                onChange("");
                setOpen(false);
              }}
              className="w-full rounded-sm px-2 py-1.5 text-xs text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              Clear date
            </button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
