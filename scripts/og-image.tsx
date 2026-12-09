// Vorlage für public/og.png (Vorschaubild für WhatsApp, LinkedIn & Co.).
// Neu erzeugen: Datei nach app/opengraph-image.tsx kopieren, `npm run build`,
// dann out/opengraph-image nach public/og.png kopieren und die Datei wieder entfernen.
// (Als statische PNG, weil GitHub Pages Dateien ohne Endung nicht als Bild ausliefert.)
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

// Vorschaubild für WhatsApp, LinkedIn & Co. – wird beim Build einmalig als PNG erzeugt.
export const dynamic = "force-static";
export const alt = "Schweifel Elektro Service – Elektroprüfung in Greven";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const font = await readFile(
    join(process.cwd(), "node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-700-normal.woff")
  );
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0e1217", padding: 72, fontFamily: "Barlow" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ width: 96, height: 96, background: "#FFDF42", borderRadius: 22, display: "flex", alignItems: "center", justifyContent: "center", color: "#C7183F", fontSize: 50 }}>
            SES
          </div>
          <div style={{ display: "flex", flexDirection: "column", color: "#fff" }}>
            <span style={{ fontSize: 44 }}>SCHWEIFEL</span>
            <span style={{ fontSize: 22, letterSpacing: 8, color: "rgba(255,255,255,.6)" }}>ELEKTRO SERVICE</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 96, lineHeight: 0.95, color: "#fff", maxWidth: 900 }}>Elektroprüfung, die Ihren Betrieb sicher hält.</span>
          <span style={{ marginTop: 28, fontSize: 34, color: "#C7183F" }}>
            DGUV V3 · E-Check · Brandmeldeanlagen – {site.city}
          </span>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Barlow", data: font, weight: 700, style: "normal" }] }
  );
}
