import { Minus, Plus, Trash2 } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { money, useCart } from "./cart";

export function CartDrawer() {
  const { open, setOpen, lines, total, setQty, remove } = useCart();
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent className="flex w-full flex-col sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Your cart</SheetTitle>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto px-4">
          {lines.length === 0 ? (
            <p className="py-16 text-center text-sm text-muted-foreground">Your cart is empty.</p>
          ) : (
            <ul className="divide-y divide-border">
              {lines.map(({ product: p, qty }) => (
                <li key={p.id} className="grid grid-cols-[64px_minmax(0,1fr)_auto] gap-3 py-4">
                  <img src={p.image} alt="" className="size-16 rounded-sm bg-muted object-cover" />
                  <div className="min-w-0">
                    <p className="line-clamp-2 text-xs font-semibold">{p.title}</p>
                    <div className="mt-2 inline-flex items-center rounded-sm border border-border">
                      <button
                        aria-label="Decrease"
                        onClick={() => setQty(p.id, qty - 1)}
                        className="p-1.5 hover:text-brand"
                      >
                        <Minus className="size-3" />
                      </button>
                      <span className="w-6 text-center text-xs tabular-nums">{qty}</span>
                      <button
                        aria-label="Increase"
                        onClick={() => setQty(p.id, qty + 1)}
                        className="p-1.5 hover:text-brand"
                      >
                        <Plus className="size-3" />
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <span className="text-sm font-bold">{money(p.price * qty)}</span>
                    <button
                      aria-label={`Remove ${p.title}`}
                      onClick={() => remove(p.id)}
                      className="text-muted-foreground hover:text-sale"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="border-t border-border p-4">
          <div className="mb-3 flex justify-between text-sm font-semibold">
            <span>Subtotal</span>
            <span>{money(total)}</span>
          </div>
          <button
            disabled={!lines.length}
            onClick={() => {
              setOpen(false);
              window.location.href = "/checkout";
            }}
            className="h-11 w-full rounded-sm bg-brand text-sm font-semibold text-brand-foreground transition hover:opacity-90 disabled:opacity-50"
          >
            Checkout
          </button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
