import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { CallBand } from "@/components/call-band";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Über uns",
  description: "Schweifel Elektroservice GmbH – Elektroinstallateur und Betriebsmittelprüfer aus Greven.",
};

export default function About() {
  return (
    <>
      <PageHero title="Über uns">
        Elektroinstallateur und Betriebsmittelprüfer aus Greven – für private und gewerbliche Kunden.
      </PageHero>
      <section className="mx-auto grid max-w-6xl gap-14 px-5 py-20 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5 text-lg text-cable">
          <p>
            Die {site.legalName} ist ein Fachbetrieb für Elektroinstallationen in Greven. Wir prüfen elektrische
            Geräte und Anlagen nach DGUV Vorschrift 3, führen den E-Check durch und kümmern uns um Rauchmelder,
            Brand- und Einbruchmeldeanlagen sowie Haushaltsgeräte.
          </p>
          <p>
            Für jede Prüfung setzen wir ausschließlich zertifiziertes Fachpersonal ein. Dabei greifen wir auf die
            erfahrenen Mitarbeitenden unseres Partnerbetriebs zurück und auf langjährige Erfahrung in der
            Elektroinstallation.
          </p>
        </div>
        <dl className="space-y-6 border-l-4 border-signal pl-6">
          <div><dt className="text-sm text-cable">Geschäftsführer</dt><dd className="text-xl font-semibold">{site.director}</dd></div>
          <div><dt className="text-sm text-cable">Partner</dt><dd className="text-xl font-semibold">{site.partner}</dd></div>
          <div><dt className="text-sm text-cable">Standort</dt><dd className="text-xl font-semibold">{site.street}, {site.zip} {site.city}</dd></div>
        </dl>
      </section>
      <CallBand />
    </>
  );
}
