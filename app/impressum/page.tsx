import type { Metadata } from "next";
import Link from "next/link";
import { Building2, FileText, Landmark, Mail, MapPin, Phone, Receipt, UserRound } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/motion";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Impressum", robots: { index: false } };

// Angaben gemäß § 5 DDG. Quelle: bisheriges Impressum von schweifel-elektroservice.de.
const rows = [
  { icon: UserRound, label: "Vertreten durch", value: <>Geschäftsführer {site.director}</> },
  { icon: Landmark, label: "Registereintrag", value: <>{site.registerCourt}<br />{site.registerNumber}</> },
  { icon: Receipt, label: "Umsatzsteuer-ID", value: <>{site.vatId}<br /><span className="text-cable">gemäß § 27a UStG</span></> },
  { icon: Building2, label: "Zuständige Kammer", value: site.chamber },
];

export default function Impressum() {
  return (
    <>
      <PageHero title="Impressum">Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG)</PageHero>

      <section className="mx-auto max-w-6xl px-5 py-16 lg:py-24">
        <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr]">
          {/* Anbieter */}
          <Reveal className="relative overflow-hidden rounded-[2rem] bg-[var(--color-night)] p-8 text-white sm:p-10">
            <div aria-hidden className="grain absolute inset-0 opacity-[0.06] mix-blend-overlay" />
            <p className="relative text-sm font-medium text-white/60">Anbieter dieser Website</p>
            <h2 className="relative mt-3 text-[clamp(2.25rem,5vw,3.5rem)] font-bold leading-[0.95] text-white">{site.legalName}</h2>
            <address className="relative mt-8 grid gap-4 not-italic">
              <span className="flex gap-3">
                <MapPin aria-hidden className="mt-0.5 size-5 shrink-0 text-signal" />
                <span>{site.street}<br />{site.zip} {site.city}</span>
              </span>
              <a href={site.phoneHref} className="flex gap-3 hover:underline">
                <Phone aria-hidden className="mt-0.5 size-5 shrink-0 text-signal" /> {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="flex gap-3 break-all hover:underline">
                <Mail aria-hidden className="mt-0.5 size-5 shrink-0 text-signal" /> {site.email}
              </a>
            </address>
          </Reveal>

          {/* Pflichtangaben */}
          <dl className="grid gap-5 sm:grid-cols-2">
            {rows.map(({ icon: Icon, label, value }, i) => (
              <Reveal key={label} delay={0.06 * (i + 1)} className="rounded-[1.5rem] border-2 border-line bg-white p-6">
                <Icon aria-hidden strokeWidth={1.75} className="size-6 text-signal" />
                <dt className="mt-4 text-sm text-cable">{label}</dt>
                <dd className="mt-1 text-lg font-semibold leading-snug text-graphite">{value}</dd>
              </Reveal>
            ))}
          </dl>
        </div>

        <Reveal className="mt-5 flex flex-col gap-4 rounded-[1.5rem] bg-isolator p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex gap-4">
            <FileText aria-hidden strokeWidth={1.75} className="mt-0.5 size-6 shrink-0 text-signal" />
            <p className="max-w-[60ch] text-cable">
              Wie wir mit Ihren Daten umgehen, steht in der Datenschutzerklärung.
            </p>
          </div>
          <Link href="/datenschutzerklaerung/" className="inline-flex shrink-0 items-center rounded-full border-2 border-graphite px-5 py-2.5 font-semibold text-graphite transition-colors hover:bg-graphite hover:text-white">
            Zur Datenschutzerklärung
          </Link>
        </Reveal>
      </section>
    </>
  );
}
