import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { ContactForm } from "@/components/contact-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontakt & Anfahrt",
  description: `Schweifel Elektroservice, ${site.street}, ${site.zip} ${site.city}. Telefon ${site.phone}.`,
};

export default function Kontakt() {
  const rows = [
    { icon: Phone, label: "Telefon", value: site.phone, href: site.phoneHref },
    { icon: Mail, label: "E-Mail", value: site.email, href: `mailto:${site.email}` },
    { icon: Clock, label: "Bürozeiten", value: site.hours },
    { icon: MapPin, label: "Adresse", value: `${site.street}, ${site.zip} ${site.city}`, href: site.mapsHref },
  ];
  return (
    <>
      <PageHero title="Kontakt">Rufen Sie an oder schreiben Sie uns, was geprüft werden soll.</PageHero>
      <section className="mx-auto grid max-w-6xl gap-14 px-5 py-20 lg:grid-cols-[1fr_1.6fr]">
        <div id="anfahrt">
          <ul className="space-y-6">
            {rows.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex gap-4">
                <Icon aria-hidden strokeWidth={1.75} className="mt-0.5 size-6 shrink-0 text-signal" />
                <div>
                  <p className="text-sm text-cable">{label}</p>
                  {href ? (
                    <a href={href} className="text-lg font-semibold underline-offset-4 hover:underline" {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                      {value}
                    </a>
                  ) : (
                    <p className="text-lg font-semibold">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-cable">
            Der Link zur Adresse öffnet OpenStreetMap in einem neuen Fenster. Auf dieser Seite ist bewusst keine Karte
            eingebettet, damit beim Aufruf keine Daten an Kartendienste gehen.
          </p>
        </div>
        <div>
          <h2 className="text-4xl font-bold">Anfrage schreiben</h2>
          <div className="mt-6"><ContactForm /></div>
        </div>
      </section>
    </>
  );
}
