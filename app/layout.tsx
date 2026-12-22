import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { ShortlistProvider } from "@/components/shortlist-provider";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ShortlistDrawer } from "@/components/layout/shortlist-drawer";
import { FloatingContactDock } from "@/components/layout/floating-contact-dock";
import { getSiteStore } from "@/lib/site-store";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: {
    default: "Final Touch | Architectural & Home Lighting — Dharga Town, Sri Lanka",
    template: "%s | Final Touch — Dharga Town",
  },
  description:
    "Final Touch is a curated architectural and residential lighting showroom in Dharga Town, Sri Lanka. Discover chandeliers, house LEDs, light shades, kitchen island pendants, mirror vanity lights, and weatherproof garden lighting from trusted global and Sri Lankan manufacturers.",
  keywords: [
    "Final Touch",
    "Dharga Town lighting shop",
    "Sri Lanka lighting showroom",
    "chandeliers Sri Lanka",
    "LED lights Dharga Town",
    "kitchen island lights",
    "mirror vanity lights",
    "garden outdoor lights",
    "Orange Electric lighting",
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const store = await getSiteStore();

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable} h-full overflow-x-clip`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground antialiased">
        <ShortlistProvider>
          <SiteHeader />
          <main className="flex-1 overflow-x-clip">{children}</main>
          <SiteFooter categories={store.categories} showroom={store.showroom} />
          <ShortlistDrawer showroom={store.showroom} />
          <FloatingContactDock showroom={store.showroom} />
        </ShortlistProvider>
      </body>
    </html>
  );
}
