"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  PackageCheck,
  Phone,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { toast } from "sonner";
import { StorePage } from "@/components/store/StorePage";
import { useStoreConfig } from "@/components/store/StoreConfig";
import { site } from "@/data/products";
import { API_URL } from "@/lib/api";

const card = "rounded-md border border-border bg-background p-5";
const link =
  "inline-flex h-9 items-center justify-center rounded-sm bg-brand px-4 text-xs font-semibold text-brand-foreground transition hover:opacity-90";
const secondary =
  "inline-flex h-9 items-center justify-center rounded-sm border border-border px-4 text-xs font-semibold transition hover:border-brand hover:text-brand";

const subjects = ["General", "Order", "Product", "Warranty", "Delivery", "Careers"];

export function About() {
  const { config } = useStoreConfig();
  const s = { ...site, ...((config?.settings ?? {}) as Partial<typeof site>) };
  const page = config?.pageContent?.about;
  const features = page?.features?.length
    ? page.features.map((item, i) => ({
        ...item,
        icon: [ShieldCheck, Truck, MapPin, MessageCircle][i % 4],
      }))
    : [
        {
          icon: ShieldCheck,
          title: "15-year frame warranty",
          text: "Sofa frames built to last.",
        },
        { icon: Truck, title: "Free local delivery", text: "Across the Kathmandu valley." },
        { icon: MapPin, title: "Kathmandu showroom", text: "See and feel before you buy." },
        { icon: MessageCircle, title: "Real support", text: "Talk to our furniture team." },
      ];

  return (
    <StorePage>
      <div className="mx-auto max-w-[1280px] px-4 py-8 lg:px-6">
        <div className={`${card} grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-center`}>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-brand">
              {page?.eyebrow || "Our story"}
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold">
              {page?.title || "Furniture made to stay"}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {page?.body ||
                `${s.fullName} handcrafts sofas, beds, wardrobes and dining furniture for Kathmandu homes. We combine local craftsmanship with durable materials so every piece looks good and lasts for years.`}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a href={page?.ctaHref || "/shop"} className={link}>
                {page?.ctaLabel || "Shop the collection"}
              </a>
              <a href="/contact" className={secondary}>
                Talk to us
              </a>
            </div>
          </div>
          <img
            src={page?.image || s.hero.sofa}
            alt={`Handcrafted ${s.fullName} furniture`}
            className="h-64 w-full rounded-md bg-muted object-cover"
          />
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item) => (
            <div key={item.title} className={card}>
              <item.icon className="size-5 text-brand" />
              <h2 className="mt-3 font-display text-sm font-semibold">{item.title}</h2>
              <p className="mt-1 text-xs text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </StorePage>
  );
}

export function Contact({ initialSubject = "General" }: { initialSubject?: string }) {
  const { config } = useStoreConfig();
  const s = { ...site, ...((config?.settings ?? {}) as Partial<typeof site>) };
  const page = config?.pageContent?.contact;
  const options = subjects.includes(initialSubject) ? subjects : [initialSubject, ...subjects];
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: initialSubject,
    message: "",
  });
  const [busy, setBusy] = useState(false);

  const field = (key: keyof typeof form) => ({
    value: form[key],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value })),
  });
  const input =
    "h-10 w-full rounded-sm border border-border bg-background px-3 text-sm outline-hidden focus:border-brand";

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Message could not be sent");
      toast.success("Message sent. We will get back to you soon.");
      setForm((f) => ({ ...f, name: "", email: "", phone: "", message: "" }));
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <StorePage>
      <div className="mx-auto max-w-[1280px] px-4 py-8 lg:px-6">
        <h1 className="font-display text-3xl font-bold">{page?.title || "Contact us"}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {page?.intro || "Questions about an order, a product or your home? Send us a message."}
        </p>

        <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
          <form onSubmit={(e) => void submit(e)} className={`${card} grid gap-4`}>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1 text-xs font-semibold">
                Your name
                <input required {...field("name")} className={input} />
              </label>
              <label className="grid gap-1 text-xs font-semibold">
                Email
                <input required type="email" {...field("email")} className={input} />
              </label>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1 text-xs font-semibold">
                Phone
                <input {...field("phone")} className={input} />
              </label>
              <label className="grid gap-1 text-xs font-semibold">
                Subject
                <select {...field("subject")} className={input}>
                  {options.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <label className="grid gap-1 text-xs font-semibold">
              Message
              <textarea
                required
                rows={6}
                {...field("message")}
                className={`${input} h-auto py-3`}
              />
            </label>
            <button disabled={busy} className={`${link} w-fit disabled:opacity-50`}>
              {busy ? "Sending…" : "Send message"}
            </button>
          </form>

          <aside className="grid h-fit gap-3">
            <div className={card}>
              <h2 className="font-display text-sm font-semibold">Reach us directly</h2>
              <a
                href={`mailto:${s.email}`}
                className="mt-3 flex items-center gap-2 text-xs hover:text-brand"
              >
                <Mail className="size-4 text-brand" /> {s.email}
              </a>
              <a
                href={s.phoneHref}
                className="mt-2 flex items-center gap-2 text-xs hover:text-brand"
              >
                <Phone className="size-4 text-brand" /> {s.phone}
              </a>
              <p className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                <MapPin className="size-4 text-brand" /> {s.address}
              </p>
            </div>
            <div className={card}>
              <h2 className="font-display text-sm font-semibold">Order help</h2>
              <p className="mt-2 text-xs text-muted-foreground">
                Already placed an order? Track it or check our delivery answers.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a href="/orders" className={secondary}>
                  Track order
                </a>
                <a href="/faqs" className={secondary}>
                  FAQs
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </StorePage>
  );
}

const faqs = [
  {
    id: "delivery",
    q: "Do you offer free delivery?",
    a: "Yes. Delivery is free on furniture orders inside the Kathmandu valley. For locations outside the valley, our team confirms the delivery charge before dispatch.",
  },
  {
    id: "warranty",
    q: "What does the 15-year warranty cover?",
    a: "Sofa frames are covered for 15 years against manufacturing defects. Fabric, cushions and normal wear are excluded. Contact us with your order number if you need a warranty check.",
  },
  {
    id: "cancel",
    q: "Can I cancel my order?",
    a: "Yes, while the order is still in Placed status. Open the order from your account page and use Cancel order. Once confirmed or shipped, contact our team instead.",
  },
  {
    id: "payment",
    q: "Which payment methods do you accept?",
    a: "We accept bank transfer and cash on delivery. Our team shares the bank details after your order is placed.",
  },
  {
    id: "showroom",
    q: "Can I visit the showroom?",
    a: "Yes. Our Kathmandu showroom is open Sunday to Friday. See the Store Locator page for the address and contact details.",
  },
];

export function Faqs() {
  const { config } = useStoreConfig();
  const page = config?.pageContent?.faqs;
  const items = page?.items?.length ? page.items : faqs;

  return (
    <StorePage>
      <div className="mx-auto max-w-[900px] px-4 py-8 lg:px-6">
        <h1 className="font-display text-3xl font-bold">
          {page?.title || "Frequently asked questions"}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {page?.intro || "Quick answers about delivery, warranty, payment and orders."}
        </p>
        <div className="mt-6 grid gap-3">
          {items.map((item, i) => (
            <details key={item.id || i} id={item.id} className={`${card} scroll-mt-24`}>
              <summary className="cursor-pointer font-display text-sm font-semibold">
                {item.q}
              </summary>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
        <div className={`${card} mt-4`}>
          <h2 className="font-display text-sm font-semibold">Still need help?</h2>
          <p className="mt-1 text-xs text-muted-foreground">Our team is happy to answer.</p>
          <a href="/contact" className={`${link} mt-3`}>
            Contact us
          </a>
        </div>
      </div>
    </StorePage>
  );
}

export function StoreLocator() {
  const { config } = useStoreConfig();
  const s = { ...site, ...((config?.settings ?? {}) as Partial<typeof site>) };
  const page = config?.pageContent?.storeLocator;
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.address)}`;
  return (
    <StorePage>
      <div className="mx-auto max-w-[1280px] px-4 py-8 lg:px-6">
        <h1 className="font-display text-3xl font-bold">{page?.title || "Store locator"}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {page?.intro || "Visit us in Kathmandu."}
        </p>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className={`${card} grid gap-4`}>
            <div>
              <h2 className="font-display text-lg font-semibold">{s.fullName}</h2>
              <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="size-4 text-brand" /> {s.address}
              </p>
              <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="size-4 text-brand" />{" "}
                {page?.hours || "Sunday – Friday, 10:00 AM – 7:00 PM"}
              </p>
              <a
                href={s.phoneHref}
                className="mt-2 flex items-center gap-2 text-sm hover:text-brand"
              >
                <Phone className="size-4 text-brand" /> {s.phone}
              </a>
              <a
                href={`mailto:${s.email}`}
                className="mt-2 flex items-center gap-2 text-sm hover:text-brand"
              >
                <Mail className="size-4 text-brand" /> {s.email}
              </a>
            </div>
            <div className="flex flex-wrap gap-2">
              <a href={maps} target="_blank" rel="noreferrer" className={link}>
                Open in Google Maps
              </a>
              <a href="/contact" className={secondary}>
                Send a message
              </a>
            </div>
          </div>
          <div className={`${card} flex min-h-72 items-center justify-center bg-muted/40`}>
            <div className="text-center">
              <MapPin className="mx-auto size-10 text-brand" />
              <p className="mt-3 font-display text-base font-semibold">{s.address}</p>
              <p className="mt-1 text-xs text-muted-foreground">Map link opens in a new tab.</p>
            </div>
          </div>
        </div>
      </div>
    </StorePage>
  );
}

export function Help() {
  const { config } = useStoreConfig();
  const s = { ...site, ...((config?.settings ?? {}) as Partial<typeof site>) };
  const page = config?.pageContent?.help;
  const fallbackOptions = [
    {
      icon: PackageCheck,
      title: "Track an order",
      text: "Check your latest order status.",
      href: "/orders",
    },
    { icon: Truck, title: "Delivery answers", text: "Timing and charges.", href: "/faqs#delivery" },
    {
      icon: ShieldCheck,
      title: "Warranty",
      text: "Frame coverage and claims.",
      href: "/faqs#warranty",
    },
    {
      icon: MessageCircle,
      title: "Contact support",
      text: "Send our team a message.",
      href: "/contact",
    },
  ];
  const icons = [PackageCheck, Truck, ShieldCheck, MessageCircle];
  const options = page?.options?.length
    ? page.options.map((item, i) => ({ ...item, icon: icons[i % icons.length] }))
    : fallbackOptions;
  return (
    <StorePage>
      <div className="mx-auto max-w-[900px] px-4 py-8 lg:px-6">
        <h1 className="font-display text-3xl font-bold">{page?.title || "Help & support"}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {page?.intro || "Choose what you need help with."}
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {options.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className={`${card} transition hover:border-brand`}
            >
              <item.icon className="size-5 text-brand" />
              <h2 className="mt-3 font-display text-sm font-semibold">{item.title}</h2>
              <p className="mt-1 text-xs text-muted-foreground">{item.text}</p>
            </a>
          ))}
        </div>
        <div className={`${card} mt-4`}>
          <p className="text-xs text-muted-foreground">Prefer a direct line?</p>
          <a href={s.phoneHref} className="mt-2 block text-sm font-semibold hover:text-brand">
            {s.phone}
          </a>
          <a
            href={`mailto:${s.email}`}
            className="mt-1 block text-sm font-semibold hover:text-brand"
          >
            {s.email}
          </a>
        </div>
      </div>
    </StorePage>
  );
}
