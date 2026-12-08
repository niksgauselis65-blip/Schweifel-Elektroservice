# Schweifel Elektroservice – Website

Neue Website für die Schweifel Elektroservice GmbH, Greven. Next.js (statischer Export), Tailwind CSS v4, ohne Server, ohne Cookies, ohne Drittanbieter-Requests.

## Befehle

```bash
npm install
npm run dev      # lokale Vorschau auf http://localhost:3000
npm run build    # statische Seite in ./out
```

Deployment: `.github/workflows/deploy.yml` veröffentlicht bei jedem Push auf `main` auf GitHub Pages. Die Dateien in `out/` laufen auch auf Netlify oder jedem normalen Webspace.

## Inhalte ändern

Alle Firmendaten, Leistungen, Ablauf und FAQ stehen in **`lib/site.ts`**. Seiten und Komponenten lesen nur von dort.

## Aufbau

| Bereich | Datei |
| --- | --- |
| Farben, Schriften, Animationen (Design-Tokens) | `app/globals.css` |
| Startseite | `app/page.tsx` |
| Leistungsseiten (DGUV V3, E-Check, Brandmeldeanlagen) | `app/[service]/page.tsx` |
| Über uns, Kontakt, Impressum, Datenschutz | `app/*/page.tsx` |
| Weiterleitungen alter URLs (/anfahrt, /partner) | `app/anfahrt`, `app/partner` |
| Prüfplakette (Hero-Animation) | `components/pruefplakette.tsx` |
| Kontaktformular (React Hook Form + Zod) | `components/contact-form.tsx` |

## Verwendete Quellen und Lizenzen

Alle Abhängigkeiten sind für kommerzielle Kundenprojekte freigegeben.

| Quelle | Verwendung | Lizenz |
| --- | --- | --- |
| Next.js, React | Framework, statischer Export | MIT |
| Tailwind CSS | Styling | MIT |
| shadcn/ui | Muster für Button, Input, Textarea, Accordion, `cn()` – als eigener Code übernommen, kein Radix installiert | MIT |
| Magic UI | Marquee (Geräte-Laufband), reines CSS | MIT |
| Motion | Plakette, Scroll-Animationen, mobiles Menü, Akkordeon, Formular | MIT |
| Lenis | Smooth Scrolling | MIT |
| MotionSites Web Builder (eigenes Repo „Motionsites“) | Rezepte für Blur-Rise-Headline, Stacking Cards, Scroll-Marquee, Wort-Reveal, Magnetic Hover, Spotlight, Filmkorn, Floating Pill Nav – als eigener Code nachgebaut | MIT (Code/Rezepte) |
| Lucide | Icons | ISC |
| React Hook Form, @hookform/resolvers | Formular | MIT |
| Zod | Validierung | MIT |
| class-variance-authority | Button-Varianten | Apache-2.0 |
| clsx, tailwind-merge | Klassen-Helfer | MIT |
| Barlow, Barlow Condensed (via Fontsource) | Schriften, lokal ausgeliefert | SIL OFL 1.1 |

**Nicht verwendet:** Aceternity UI. Deren Lizenzseite regelt nur die Pro-Komponenten (Kundenprojekte erlaubt, Weitergabe als Quellcode oder Template nicht); für die kostenlosen Komponenten gibt es keinen eindeutigen Lizenztext. Die gewünschten Effekte sind mit Magic UI und Motion abgedeckt.

## Animationen (Version 2)

| Effekt | Datei |
| --- | --- |
| Platine mit Strompulsen + Cursor-Spotlight (Hero) | `components/circuit-field.tsx` |
| Blur-Rise, Reveal, Magnetic, 3D-Tilt, Wort-Reveal, Lenis | `components/motion.tsx` |
| Scroll-Marquee, gestapelte Leistungskarten, Kabel-Ablauf | `components/sections.tsx` |
| Schwebende Glas-Navigation, Kreis-Menü mobil | `components/header.tsx` |

Alle Effekte schalten sich bei „Bewegung reduzieren“ (prefers-reduced-motion) ab.

## Knowledge Graph (graphify)

`graphify-out/` enthält einen Code-Graphen des Projekts (`graph.html` im Browser öffnen). Nach Code-Änderungen aktualisieren mit:

```bash
pip install graphifyy
graphify update .
```

`CLAUDE.md` und `.claude/settings.json` sorgen dafür, dass Claude Code den Graphen automatisch nutzt.

## Vor dem Livegang

- [x] SES-Logo als SVG eingesetzt (`components/logo.tsx`, Favicon `app/icon.svg`)
- [ ] Demo-Modus beenden: `isDemo = false` in `lib/site.ts` (entfernt noindex, aktiviert Sitemap und Google-Firmendaten)
- [ ] Datenschutzerklärung vom Betrieb freigeben lassen; bei Hosting-Wechsel Abschnitt „Hosting“ anpassen (`app/datenschutzerklaerung/page.tsx`)
- [ ] FAQ-Antworten (Prüffristen, Ablauf) vom Betrieb freigeben lassen
- [ ] Eigene Fotos vom Team bzw. von Prüfungen ergänzen, falls vorhanden
- [ ] Optional: Formular-Dienst anbinden, falls Anfragen ohne Mailprogramm gesendet werden sollen
