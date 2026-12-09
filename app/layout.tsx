import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SmoothScroll } from "@/components/motion";
import { isDemo, site } from "@/lib/site";
import "./globals.css";

// Schriften lokal ausgeliefert (DSGVO: keine Verbindung zu Google Fonts).
const barlow = localFont({
  variable: "--font-barlow",
  display: "swap",
  src: [
    { path: "../node_modules/@fontsource/barlow/files/barlow-latin-400-normal.woff2", weight: "400" },
    { path: "../node_modules/@fontsource/barlow/files/barlow-latin-500-normal.woff2", weight: "500" },
    { path: "../node_modules/@fontsource/barlow/files/barlow-latin-600-normal.woff2", weight: "600" },
  ],
});
const barlowCondensed = localFont({
  variable: "--font-barlow-condensed",
  display: "swap",
  src: [
    { path: "../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-600-normal.woff2", weight: "600" },
    { path: "../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-700-normal.woff2", weight: "700" },
  ],
});

export const metadata: Metadata = {
  // Auf GitHub Pages zeigt NEXT_PUBLIC_SITE_URL auf die Demo-Adresse, damit Vorschaubilder funktionieren.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || site.url),
  title: {
    default: "Schweifel Elektroservice – DGUV V3 Prüfung & E-Check in Greven",
    template: "%s | Schweifel Elektroservice Greven",
  },
  description:
    "Elektroinstallateur und Betriebsmittelprüfer aus Greven: DGUV V3 Prüfung, E-Check und Prüfung von Brandmeldeanlagen für Betriebe und Haushalte.",
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: site.name,
    images: [{ url: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/og.png`, width: 1200, height: 630, alt: "Schweifel Elektro Service – Elektroprüfung in Greven" }],
  },
  twitter: { card: "summary_large_image" },
  ...(isDemo && { robots: { index: false, follow: false, googleBot: { index: false, follow: false } } }),
};

export const viewport: Viewport = { themeColor: "#c7183f" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Electrician",
  name: site.legalName,
  url: site.url,
  telephone: "+49 2571 938845",
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.street,
    postalCode: site.zip,
    addressLocality: site.city,
    addressCountry: "DE",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "16:00",
  },
  areaServed: "Greven und Umgebung",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${barlow.variable} ${barlowCondensed.variable}`}>
      <body>
        <a href="#main" className="sr-only z-50 rounded-md bg-signal px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Zum Inhalt springen
        </a>
        <SmoothScroll />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        {!isDemo && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      </body>
    </html>
  );
}
