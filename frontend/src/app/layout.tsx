import type { Metadata } from "next";
import type { ReactNode } from "react";
import { StoreProviders } from "@/components/store/StoreProviders";
import "@/styles.css";

export const metadata: Metadata = {
  title: "Lux Sofa Kathmandu — Sofas, Beds & Wardrobes",
  description: "Shop handcrafted sofas, beds, wardrobes and dining furniture in Kathmandu.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:ital,wght@0,600;0,700;1,700;1,800&display=swap"
        />
      </head>
      <body>
        <StoreProviders>{children}</StoreProviders>
      </body>
    </html>
  );
}
