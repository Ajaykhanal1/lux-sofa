"use client";

import type { ReactNode } from "react";
import { AuthProvider } from "./auth";
import { CartDrawer } from "./CartDrawer";
import { CartProvider } from "./cart";
import { StoreConfigProvider } from "./StoreConfig";
import { Toaster } from "@/components/ui/sonner";

export function StoreProviders({ children }: { children: ReactNode }) {
  return (
    <StoreConfigProvider>
      <AuthProvider>
        <CartProvider>
          {children}
          <CartDrawer />
          <Toaster position="bottom-center" />
        </CartProvider>
      </AuthProvider>
    </StoreConfigProvider>
  );
}
