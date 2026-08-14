import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { RestaurantJsonLd } from "@/components/JsonLd";
import { SmoothScroll } from "@/components/SmoothScroll";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  style: ["normal", "italic"],
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const SITE_URL = "https://www.caprerapizza.fr";
const description =
  "Pizzeria artisanale à Saint-Martin-sur-le-Pré, près de Châlons-en-Champagne. Pâte fraîche maison, garnie à la main, cuite au four à pain. Sur place, à emporter ou en livraison. Commandez au 03 51 15 12 43.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Caprera Pizza — Pizzeria artisanale à Saint-Martin-sur-le-Pré",
    template: "%s · Caprera Pizza",
  },
  description,
  keywords: [
    "Caprera Pizza",
    "pizzeria Saint-Martin-sur-le-Pré",
    "pizza Saint-Martin-sur-le-Pré",
    "pizzeria Châlons-en-Champagne",
    "pizza à emporter Châlons",
    "livraison pizza Marne",
    "four à pain",
    "pizza artisanale",
  ],
  authors: [{ name: "Caprera Pizza" }],
  applicationName: "Caprera Pizza",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: "Caprera Pizza",
    title: "Caprera Pizza — Pizzeria artisanale à Saint-Martin-sur-le-Pré",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Caprera Pizza — Pizzeria artisanale",
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "restaurant",
};

export const viewport: Viewport = {
  themeColor: "#eaf1fa",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${fraunces.variable} ${instrument.variable} antialiased`}>
      <body className="min-h-dvh">
        <SmoothScroll />
        {/* Without JS the scroll-reveal elements never get their observer, so
            force them visible — the page must show all content without JS. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        <a
          href="#carte"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-carbone focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-cream"
        >
          Aller à la carte
        </a>
        {children}
        <RestaurantJsonLd />
      </body>
    </html>
  );
}
