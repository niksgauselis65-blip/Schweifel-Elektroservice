// Zentrale Firmendaten – Quelle: www.schweifel-elektroservice.de (Stand 12/2026).
// Änderungen an Telefon, Zeiten oder Adresse nur hier vornehmen.

// Demo-Modus: Solange die Seite nur als Vorschlag online ist, wird sie von Suchmaschinen ausgeschlossen
// (noindex auf allen Seiten). Für den echten Livegang auf false setzen.
export const isDemo = true;

export const site = {
  name: "Schweifel Elektroservice",
  legalName: "Schweifel Elektroservice GmbH",
  url: "https://www.schweifel-elektroservice.de",
  phone: "02571 938845",
  phoneHref: "tel:+492571938845",
  email: "info@schweifel-elektroservice.de",
  street: "Gutenbergstraße 15",
  zip: "48268",
  city: "Greven",
  hours: "Mo–Fr, 08:00–16:00 Uhr",
  hoursShort: "Mo–Fr 8–16 Uhr",
  director: "Timo Schweifel",
  registerCourt: "Amtsgericht Steinfurt",
  registerNumber: "HRB 12865",
  vatId: "DE 331 132 598",
  chamber: "IHK Nordwestfalen",
  partner: "Miele Spezialist Schweifel Hausgeräte GmbH",
  mapsHref:
    "https://www.openstreetmap.org/search?query=Gutenbergstra%C3%9Fe%2015%2C%2048268%20Greven",
} as const;

export type ServiceSlug = "dguv-v3-pruefung" | "e-check" | "brandmeldeanlagen";

export type Service = {
  slug: ServiceSlug;
  title: string;
  short: string;
  audience: string;
  intro: string;
  checks: string[];
  benefits: string[];
  icon: "plug" | "home" | "siren";
};

export const services: Service[] = [
  {
    slug: "dguv-v3-pruefung",
    title: "DGUV V3 Prüfung",
    short: "Prüfung ortsveränderlicher und ortsfester Betriebsmittel nach DGUV Vorschrift 3 und VDE.",
    audience: "Für Betriebe, Büros, Praxen und öffentliche Einrichtungen",
    intro:
      "Arbeitgeber müssen nachweisen, dass ihre elektrischen Betriebsmittel regelmäßig geprüft werden. Wir prüfen alles mit Stecker – von der Kaffeemaschine bis zur Bohrmaschine – und auch größere Anlagen. Jede Prüfung wird dokumentiert, damit Sie den Nachweis gegenüber Berufsgenossenschaft und Versicherung in der Hand haben.",
    checks: [
      "Ortsveränderliche Geräte mit Stecker, z. B. Kaffeemaschinen, Wasserkocher, PCs, Elektrowerkzeug",
      "Verlängerungen, Mehrfachsteckdosen und Kabeltrommeln",
      "Ortsfeste Anlagen und Maschinen",
      "Funktion von Einbruchmeldeanlagen und Rauchmeldern",
    ],
    benefits: [
      "Rechtssicherer Nachweis mit Prüfprotokoll",
      "Mehr Sicherheit für Ihre Mitarbeitenden",
      "Defekte werden früh erkannt – das senkt Reparaturkosten",
      "Längere Lebensdauer der Geräte",
    ],
    icon: "plug",
  },
  {
    slug: "e-check",
    title: "E-Check",
    short: "Sicherheitsprüfung der Elektrik für Ein- und Mehrfamilienhäuser und Gewerbe.",
    audience: "Für Eigentümer, Vermieter und Gewerbetreibende",
    intro:
      "Der E-Check zeigt, ob Ihre Elektroinstallation und Ihre Geräte sicher funktionieren. Wir kommen zu Ihnen, beraten vor Ort und prüfen direkt – von der Hausinstallation über die Solaranlage bis zum Smart Home.",
    checks: [
      "Einbruchmeldeanlagen, Rauch- und Brandmelder",
      "Solaranlagen und Blitzableiter",
      "Smart-Home-Technik, z. B. elektrische Türen und Fenster",
      "Haushaltsgeräte und Unterhaltungselektronik",
    ],
    benefits: [
      "Sicherheit für Bewohner und Familie",
      "Gewissheit, dass Melder im Ernstfall auslösen",
      "Prüfung durch speziell geschultes Fachpersonal",
      "Beratung vor Ort statt Ferndiagnose",
    ],
    icon: "home",
  },
  {
    slug: "brandmeldeanlagen",
    title: "Brandmeldeanlagen",
    short: "Prüfung und Wartung von Brandmelde-, Einbruchmelde- und Notbeleuchtungsanlagen.",
    audience: "Für Gewerbe, Vermieter und Privathaushalte",
    intro:
      "Eine Brandmeldeanlage muss funktionieren, wenn es darauf ankommt. Wir prüfen alle Komponenten nach VDE, warten Notbeleuchtung und Fluchtwegpläne und beheben Mängel zügig – damit Menschen im Ernstfall genug Zeit haben, das Gebäude zu verlassen.",
    checks: [
      "Brandmeldeanlagen inklusive aller Komponenten",
      "Rauchmelder und Einbruchmeldeanlagen",
      "Notbeleuchtung und Fluchtwegpläne",
      "Instandsetzung bei festgestellten Mängeln",
    ],
    benefits: [
      "Zuverlässige Auslösung im Ernstfall",
      "Brandrisiken werden früh erkannt",
      "VDE-Prüfzeichen als Nachweis",
      "Versicherungsschutz bleibt erhalten",
    ],
    icon: "siren",
  },
];

export const devices = [
  "Kaffeemaschine",
  "Bohrmaschine",
  "Wasserkocher",
  "Kabeltrommel",
  "Mehrfachsteckdose",
  "Monitor",
  "Kühlschrank",
  "Laserdrucker",
  "Winkelschleifer",
  "Mikrowelle",
  "Ladegerät",
  "Staubsauger",
];

export const steps = [
  {
    title: "Anfrage",
    text: "Sie rufen an oder schreiben uns, was geprüft werden soll. Wir sagen Ihnen, welche Prüfung nötig ist und wie oft.",
  },
  {
    title: "Termin vor Ort",
    text: "Wir kommen zu Ihnen nach Greven oder in die Region – in den Betrieb oder ins Haus.",
  },
  {
    title: "Prüfung",
    text: "Unser zertifiziertes Fachpersonal misst jedes Gerät und jede Anlage mit moderner Prüftechnik.",
  },
  {
    title: "Protokoll und Plakette",
    text: "Sie erhalten ein Prüfprotokoll als Nachweis. Geprüfte Geräte tragen eine Prüfplakette mit dem nächsten Termin.",
  },
];

export const faqs = [
  {
    q: "Wie oft müssen Geräte nach DGUV V3 geprüft werden?",
    a: "Das hängt von Gerät und Einsatzort ab und wird in der Gefährdungsbeurteilung festgelegt. Als Richtwert nennt die DGUV Vorschrift 3 für ortsveränderliche Geräte sechs Monate, auf Baustellen drei Monate. Bei niedriger Fehlerquote kann die Frist verlängert werden, im Büro oft auf bis zu zwei Jahre. Wir sagen Ihnen, welcher Rhythmus für Ihren Betrieb passt.",
  },
  {
    q: "Was kostet eine Prüfung?",
    a: "Das richtet sich nach Anzahl und Art der Geräte. Rufen Sie uns an oder schreiben Sie uns, was geprüft werden soll – Sie bekommen ein konkretes Angebot.",
  },
  {
    q: "Müssen wir den Betrieb für die Prüfung unterbrechen?",
    a: "In der Regel nicht. Die einzelnen Geräte sind nur für die Dauer der Messung vom Netz. Größere Anlagen stimmen wir vorher mit Ihnen ab.",
  },
  {
    q: "Prüfen Sie auch für Privathaushalte?",
    a: "Ja. Mit dem E-Check prüfen wir Elektroinstallation, Melder und Geräte in Ein- und Mehrfamilienhäusern.",
  },
];
