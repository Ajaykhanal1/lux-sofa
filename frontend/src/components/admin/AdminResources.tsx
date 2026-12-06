"use client";

import { useEffect, useState } from "react";
import { Copy, Star } from "lucide-react";
import { toast } from "sonner";
import { adminApi } from "@/lib/adminApi";
import { ResourceManager, type Column, type Field, type Row } from "./ResourceManager";
import { shopCategories } from "@/data/products";

const text = (v: unknown) => String(v ?? "");

const imageColumn = (key: string, label: string): Column => ({
  key,
  label,
  render: (row) =>
    text(row[key]) ? (
      <img src={text(row[key])} alt="" className="size-9 rounded-sm bg-muted object-cover" />
    ) : (
      "—"
    ),
});

const productFields: Field[] = [
  { key: "title", label: "Title", required: true, placeholder: "e.g. Modern 3-Seater Fabric Sofa" },
  { key: "sku", label: "SKU", placeholder: "Unique stock code, e.g. SOF-001" },
  { key: "vendor", label: "Vendor", placeholder: "Manufacturer or supplier name" },
  {
    key: "category",
    label: "Category",
    type: "select",
    options: shopCategories.map((c) => c.name),
  },
  {
    key: "tags",
    label: "Tags (comma separated)",
    type: "tags",
    placeholder: "e.g. modern, 3-seater, fabric",
  },
  {
    key: "price",
    label: "Price",
    type: "number",
    required: true,
    placeholder: "Selling price in Rs.",
  },
  {
    key: "compareAt",
    label: "Compare at price",
    type: "number",
    placeholder: "Original price before discount (optional)",
  },
  { key: "stock", label: "Stock", type: "number", placeholder: "Number of units available" },
  {
    key: "badgeLabel",
    label: "Badge label",
    placeholder: "Optional label, e.g. Best Seller or Sale",
  },
  { key: "badgeTone", label: "Badge tone", type: "select", options: ["brand", "sale", "sky"] },
  { key: "image", label: "Main image", type: "image" },
  { key: "gallery", label: "Gallery images", type: "images" },
  {
    key: "colors",
    label: "Colours (comma separated)",
    type: "tags",
    placeholder: "Available colours, e.g. Grey, Beige, Navy",
  },
  { key: "featured", label: "Featured", type: "boolean" },
  { key: "status", label: "Status", type: "select", options: ["active", "inactive"] },
  {
    key: "description",
    label: "Description",
    type: "textarea",
    placeholder:
      "Describe the product's style, materials, comfort, and key benefits for customers.",
  },
];

const productColumns: Column[] = [
  imageColumn("image", "Image"),
  { key: "title", label: "Product" },
  { key: "sku", label: "SKU" },
  { key: "category", label: "Category" },
  {
    key: "price",
    label: "Price",
    render: (row) => `Rs. ${Number(row.price || 0).toLocaleString()}`,
  },
  { key: "stock", label: "Stock" },
  { key: "status", label: "Status" },
];

export function AdminCatalogProducts() {
  return (
    <ResourceManager
      resource="products"
      title="Products"
      description="Edit the catalog. Changes are written back to the storefront data."
      columns={productColumns}
      fields={productFields}
      bulkDelete
      filters={[
        { key: "category", label: "Categories", options: shopCategories.map((c) => c.name) },
        { key: "status", label: "Status", options: ["active", "inactive"] },
      ]}
      extraActions={(row, reload) => (
        <>
          <button
            type="button"
            title={row.featured ? "Unfeature" : "Feature"}
            aria-label={row.featured ? "Unfeature product" : "Feature product"}
            onClick={() =>
              void adminApi(`/products/${encodeURIComponent(text(row.id))}`, {
                method: "PATCH",
                body: JSON.stringify({ featured: !row.featured }),
              })
                .then(() => {
                  toast.success("Featured updated");
                  reload();
                })
                .catch((e: Error) => toast.error(e.message))
            }
            className="inline-flex size-7 items-center justify-center rounded-sm border border-border text-muted-foreground transition hover:border-brand hover:text-brand"
          >
            <Star className={`size-3.5 ${row.featured ? "fill-sale text-sale" : ""}`} />
          </button>
          <button
            type="button"
            title="Duplicate"
            aria-label="Duplicate product"
            onClick={() =>
              void adminApi(`/products/${encodeURIComponent(text(row.id))}/duplicate`, {
                method: "POST",
              })
                .then(() => {
                  toast.success("Product duplicated");
                  reload();
                })
                .catch((e: Error) => toast.error(e.message))
            }
            className="inline-flex size-7 items-center justify-center rounded-sm border border-border text-muted-foreground transition hover:border-brand hover:text-brand"
          >
            <Copy className="size-3.5" />
          </button>
        </>
      )}
      fromRow={(row) => {
        const badge = (row.badge || {}) as Row;
        return {
          ...row,
          status: row.status || "active",
          badgeLabel: badge.label || "",
          badgeTone: badge.tone || "brand",
        };
      }}
      toPayload={(form) => {
        const { badgeLabel, badgeTone, ...rest } = form;
        return {
          ...rest,
          badge: badgeLabel
            ? { label: text(badgeLabel), tone: text(badgeTone) || "brand" }
            : undefined,
        };
      }}
    />
  );
}

export function AdminCategories() {
  return (
    <ResourceManager
      resource="categories"
      title="Categories"
      description="Shop categories shown in the header and filters."
      columns={[
        imageColumn("image", "Image"),
        { key: "name", label: "Name" },
        { key: "slug", label: "Slug" },
        { key: "count", label: "Products" },
      ]}
      fields={[
        { key: "name", label: "Name", required: true, placeholder: "e.g. Sofa" },
        { key: "slug", label: "Slug", required: true, placeholder: "URL-friendly name, e.g. sofa" },
        { key: "image", label: "Image", type: "image" },
      ]}
    />
  );
}

export function AdminCollections() {
  return (
    <ResourceManager
      resource="collections"
      title="Collections"
      description="Landing-page collections and their product filters."
      columns={[
        imageColumn("image", "Image"),
        { key: "name", label: "Name" },
        { key: "slug", label: "Slug" },
        { key: "filter", label: "Filter" },
      ]}
      fields={[
        { key: "name", label: "Name", required: true },
        { key: "slug", label: "Slug", required: true },
        { key: "filter", label: "Category / tag filter" },
        { key: "image", label: "Image URL" },
        { key: "count", label: "Product count", type: "number" },
      ]}
    />
  );
}

export function AdminSpecifications() {
  return (
    <ResourceManager
      resource="specifications"
      title="Specifications"
      description="Shared product specifications and attributes."
      columns={[
        { key: "name", label: "Name" },
        { key: "group", label: "Group" },
        { key: "value", label: "Value" },
      ]}
      fields={[
        { key: "name", label: "Name", required: true },
        {
          key: "group",
          label: "Group",
          type: "select",
          options: ["Material", "Dimensions", "Warranty", "Delivery", "Other"],
        },
        { key: "value", label: "Value", type: "textarea" },
        { key: "productIds", label: "Product IDs (comma separated)", type: "tags" },
        { key: "active", label: "Active", type: "boolean" },
      ]}
      fromRow={(row) => ({
        ...row,
        type: row.type ?? "percent",
        usedCount: row.usedCount ?? 0,
        active: row.active ?? true,
      })}
    />
  );
}

export function AdminBlog() {
  return (
    <ResourceManager
      resource="posts"
      title="Blog posts"
      description="Write and publish journal entries."
      columns={[
        imageColumn("cover", "Cover"),
        { key: "title", label: "Title" },
        { key: "slug", label: "Slug" },
        { key: "status", label: "Status" },
      ]}
      fields={[
        { key: "title", label: "Title", required: true },
        { key: "slug", label: "Slug", required: true },
        { key: "excerpt", label: "Excerpt", type: "textarea" },
        { key: "content", label: "Content", type: "textarea" },
        { key: "cover", label: "Cover image", type: "image" },
        { key: "author", label: "Author" },
        { key: "status", label: "Status", type: "select", options: ["Draft", "Published"] },
        { key: "publishedAt", label: "Published at" },
        { key: "seoTitle", label: "SEO title" },
        { key: "seoDescription", label: "SEO description", type: "textarea" },
        { key: "seoKeywords", label: "SEO keywords" },
        { key: "ogTitle", label: "OG title" },
        { key: "ogDescription", label: "OG description", type: "textarea" },
        { key: "ogImage", label: "OG image URL" },
      ]}
    />
  );
}

export function AdminPages() {
  return (
    <ResourceManager
      resource="pages"
      title="Pages"
      description="Manage store pages such as Delivery, Warranty and FAQs."
      columns={[
        { key: "title", label: "Title" },
        { key: "slug", label: "Slug" },
        { key: "status", label: "Status" },
      ]}
      fields={[
        { key: "title", label: "Title", required: true },
        { key: "slug", label: "Slug", required: true },
        { key: "content", label: "Content", type: "textarea" },
        { key: "status", label: "Status", type: "select", options: ["Draft", "Published"] },
        { key: "seoTitle", label: "SEO title" },
        { key: "seoDescription", label: "SEO description", type: "textarea" },
      ]}
    />
  );
}

export function AdminMessages() {
  return (
    <ResourceManager
      resource="messages"
      title="Contact messages"
      description="Customer enquiries received from the store."
      columns={[
        { key: "name", label: "Name" },
        { key: "email", label: "Email" },
        { key: "subject", label: "Subject" },
        { key: "status", label: "Status" },
      ]}
      fields={[
        { key: "name", label: "Name", required: true },
        { key: "email", label: "Email", required: true },
        { key: "subject", label: "Subject" },
        { key: "message", label: "Message", type: "textarea" },
        {
          key: "status",
          label: "Status",
          type: "select",
          options: ["New", "Read", "Replied", "Archived"],
        },
        { key: "reply", label: "Reply", type: "textarea" },
      ]}
    />
  );
}

export function AdminAdmins() {
  return (
    <ResourceManager
      resource="admins"
      title="Admin users"
      description="People with access to this panel."
      columns={[
        { key: "name", label: "Name" },
        { key: "email", label: "Email" },
        { key: "role", label: "Role" },
      ]}
      fields={[
        { key: "name", label: "Name", required: true },
        { key: "email", label: "Email", required: true },
        { key: "password", label: "Password", required: true },
        { key: "role", label: "Role", type: "select", options: ["superadmin", "admin", "staff"] },
      ]}
    />
  );
}

export function AdminPromoCodes() {
  return (
    <ResourceManager
      resource="promoCodes"
      title="Promo codes"
      description="Discount codes for checkout."
      columns={[
        { key: "code", label: "Code" },
        { key: "type", label: "Type" },
        { key: "value", label: "Value" },
        { key: "active", label: "Active" },
      ]}
      fields={[
        { key: "code", label: "Code", required: true, placeholder: "e.g. SOFA10" },
        { key: "type", label: "Type", type: "select", options: ["percent", "fixed"] },
        { key: "value", label: "Value", type: "number", placeholder: "e.g. 10 (10% or Rs. 10)" },
        {
          key: "minAmount",
          label: "Minimum order",
          type: "number",
          placeholder: "Optional; e.g. 5000",
        },
        {
          key: "maxDiscount",
          label: "Maximum discount",
          type: "number",
          placeholder: "Optional cap; e.g. 1000",
        },
        {
          key: "usageLimit",
          label: "Maximum uses",
          type: "number",
          placeholder: "Optional limit; e.g. 100",
        },
        { key: "validFrom", label: "Valid from", type: "date", placeholder: "Optional start date" },
        { key: "expiresAt", label: "Valid until", type: "date", placeholder: "Optional end date" },
        { key: "active", label: "Active", type: "boolean" },
      ]}
      fromRow={(row) => ({
        ...row,
        type: row.type ?? "percent",
        usedCount: row.usedCount ?? 0,
        active: row.active ?? true,
      })}
    />
  );
}

export function AdminDeals() {
  return (
    <ResourceManager
      resource="deals"
      title="Deals & promotions"
      description="Monthly offers shown across the store."
      columns={[
        imageColumn("image", "Image"),
        { key: "title", label: "Title" },
        { key: "discount", label: "Discount" },
        { key: "active", label: "Active" },
      ]}
      fields={[
        { key: "title", label: "Title", required: true },
        { key: "slug", label: "Slug" },
        { key: "discount", label: "Discount label" },
        { key: "description", label: "Description", type: "textarea" },
        { key: "image", label: "Image URL" },
        { key: "endsAt", label: "Ends at" },
        { key: "active", label: "Active", type: "boolean" },
      ]}
    />
  );
}

export function AdminFlashSale() {
  const [products, setProducts] = useState<Row[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [onlySelected, setOnlySelected] = useState(false);

  const load = () => {
    adminApi<{ products: Row[]; selected_ids: string[] }>("/flash-sale")
      .then((data) => {
        setProducts(data.products);
        setSelected(data.selected_ids);
      })
      .catch((e: Error) => toast.error(e.message));
  };

  useEffect(load, []);

  const q = query.trim().toLowerCase();
  const visible = products.filter(
    (p) =>
      (!q || text(p.title).toLowerCase().includes(q)) &&
      (!onlySelected || selected.includes(text(p.id))),
  );

  const save = async () => {
    try {
      await adminApi("/flash-sale", {
        method: "POST",
        body: JSON.stringify({ product_ids: selected }),
      });
      toast.success("Flash sale updated");
    } catch (e) {
      toast.error((e as Error).message);
    }
  };

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold">Flash sale</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            {selected.length} product{selected.length === 1 ? "" : "s"} in the flash sale.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void save()}
          className="h-9 rounded-sm bg-brand px-5 text-xs font-semibold text-brand-foreground transition hover:opacity-90"
        >
          Save selection
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <input
          aria-label="Search products"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products…"
          className="h-9 w-64 rounded-sm border border-border bg-background px-2.5 text-xs outline-hidden focus:border-brand"
        />
        <label className="flex items-center gap-2 text-xs font-semibold">
          <input
            type="checkbox"
            checked={onlySelected}
            onChange={(e) => setOnlySelected(e.target.checked)}
            className="size-4 accent-[var(--brand)]"
          />
          Show selected only
        </label>
        <button
          type="button"
          onClick={() => setSelected(visible.map((p) => text(p.id)))}
          className="h-9 rounded-sm border border-border px-3 text-xs font-semibold transition hover:border-brand"
        >
          Select all shown
        </button>
      </div>

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <label
            key={text(p.id)}
            className="flex cursor-pointer items-center gap-3 rounded-md border border-border bg-background p-3 text-xs"
          >
            <input
              type="checkbox"
              checked={selected.includes(text(p.id))}
              onChange={(e) =>
                setSelected((ids) =>
                  e.target.checked ? [...ids, text(p.id)] : ids.filter((id) => id !== text(p.id)),
                )
              }
              className="size-4 accent-[var(--brand)]"
            />
            <img src={text(p.image)} alt="" className="size-10 rounded-sm bg-muted object-cover" />
            <span className="min-w-0 flex-1 truncate font-semibold">{text(p.title)}</span>
            <span className="text-muted-foreground">
              Rs. {Number(p.price || 0).toLocaleString()}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}
