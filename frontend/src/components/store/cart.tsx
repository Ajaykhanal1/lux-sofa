import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";
import type { Product } from "@/data/products";
import { useAuth } from "./auth";

type Line = { product: Product; qty: number };
type Ctx = {
  lines: Line[];
  count: number;
  total: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (p: Product, qty?: number) => void;
  remove: (id: string) => void;
  setQty: (id: string, q: number) => void;
  clear: () => void;
  wishlist: string[];
  toggleWish: (id: string) => void;
};
const CartCtx = createContext<Ctx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [lines, setLines] = useState<Line[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [open, setOpenState] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("luxsofa-cart");
      if (raw) setLines(JSON.parse(raw) as Line[]);
      const w = window.localStorage.getItem("luxsofa-wish");
      if (w) setWishlist(JSON.parse(w) as string[]);
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem("luxsofa-cart", JSON.stringify(lines));
    window.localStorage.setItem("luxsofa-wish", JSON.stringify(wishlist));
  }, [lines, wishlist, ready]);

  const requireUser = () => {
    if (user) return true;
    toast.error("Please sign in to continue");
    window.location.href = "/login";
    return false;
  };

  const setOpen = (v: boolean) => {
    if (v && !requireUser()) return;
    setOpenState(v);
  };

  const add = (p: Product, qty = 1) => {
    if (!requireUser()) return;
    setLines((ls) => {
      const f = ls.find((l) => l.product.id === p.id);
      return f
        ? ls.map((l) => (l.product.id === p.id ? { ...l, qty: l.qty + qty } : l))
        : [...ls, { product: p, qty }];
    });
    toast.success(`${p.title} added to cart`);
    setOpenState(true);
  };
  const remove = (id: string) => setLines((ls) => ls.filter((l) => l.product.id !== id));
  const setQty = (id: string, q: number) =>
    setLines((ls) =>
      q <= 0
        ? ls.filter((l) => l.product.id !== id)
        : ls.map((l) => (l.product.id === id ? { ...l, qty: q } : l)),
    );
  const clear = () => setLines([]);
  const toggleWish = (id: string) => {
    if (!requireUser()) return;
    setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));
  };

  const count = lines.reduce((a, l) => a + l.qty, 0);
  const total = lines.reduce((a, l) => a + l.qty * l.product.price, 0);
  return (
    <CartCtx.Provider
      value={{
        lines,
        count,
        total,
        open,
        setOpen,
        add,
        remove,
        setQty,
        clear,
        wishlist,
        toggleWish,
      }}
    >
      {children}
    </CartCtx.Provider>
  );
}

export function useCart() {
  const c = useContext(CartCtx);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}

// shortcut: fixed NPR/USD peg for the demo, use a live rate before production
export const money = (n: number) => {
  const currency =
    typeof window === "undefined" ? null : window.localStorage.getItem("luxsofa-currency");
  if (currency === "USD") {
    return `$ ${(n / 133).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  return `Rs. ${Math.round(n).toLocaleString("en-NP")}`;
};
