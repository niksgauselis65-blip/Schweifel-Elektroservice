import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Datenschutzerklärung", robots: { index: false } };

// TODO vor Livegang: Den vollständigen Text der bestehenden Datenschutzerklärung
// (www.schweifel-elektroservice.de/datenschutzerklaerung) übernehmen bzw. vom Betrieb freigeben lassen.
export default function Datenschutz() {
  return (
    <>
      <PageHero title="Datenschutzerklärung" />
      <section className="mx-auto max-w-3xl space-y-6 px-5 py-16">
        <h2 className="text-3xl font-bold">Verantwortlicher</h2>
        <p>{site.legalName}, {site.street}, {site.zip} {site.city}, {site.email}</p>
        <h2 className="text-3xl font-bold">Technik dieser Website</h2>
        <p>
          Diese Website setzt keine Cookies, bindet keine Schriften, Karten oder Analysedienste von Drittanbietern
          ein. Schriftarten werden vom eigenen Server geladen.
        </p>
        <h2 className="text-3xl font-bold">Kontaktformular</h2>
        <p>
          Das Formular überträgt keine Daten an einen Server. Beim Absenden öffnet sich Ihr E-Mail-Programm mit einer
          vorausgefüllten Nachricht an uns. Erst wenn Sie diese senden, erhalten wir Ihre Angaben und verwenden sie
          ausschließlich zur Bearbeitung Ihrer Anfrage.
        </p>
        <p className="rounded-md border-2 border-dashed border-signal p-4 text-sm">
          Platzhalter: Hier die vollständige, rechtlich geprüfte Datenschutzerklärung des Betriebs einfügen
          (Hosting-Anbieter, Server-Logfiles, Rechte der Betroffenen, Aufsichtsbehörde).
        </p>
      </section>
    </>
  );
}
