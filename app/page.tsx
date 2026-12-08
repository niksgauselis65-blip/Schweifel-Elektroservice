import Link from "next/link";
import { ArrowUpRight, BadgeCheck, MapPin, Phone, Users } from "lucide-react";
import { Pruefplakette } from "@/components/pruefplakette";
import { ServiceIcon } from "@/components/service-icon";
import { Faq } from "@/components/faq";
import { CallBand } from "@/components/call-band";
import { Marquee } from "@/components/ui/marquee";
import { buttonVariants } from "@/components/ui/button";
import { devices, faqs, services, site, steps } from "@/lib/site";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-10 md:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-6 lg:pb-24">
        <div>
          <h1 className="text-[clamp(2.9rem,8vw,5.4rem)] font-bold">
            Elektroprüfung für Betriebe und Haushalte in Greven
          </h1>
          <p className="mt-6 max-w-[52ch] text-lg text-cable">
            DGUV V3 Prüfung, E-Check und Wartung von Brandmeldeanlagen – durch zertifiziertes Fachpersonal, mit
            Prüfprotokoll und Plakette für jedes Gerät.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={site.phoneHref} className={buttonVariants({ size: "lg" })}>
              <Phone /> {site.phone}
            </a>
            <Link href="/kontakt/" className={buttonVariants({ variant: "outline", size: "lg" })}>
              Anfrage schreiben
            </Link>
          </div>
          <p className="mt-4 text-sm text-cable">Erreichbar {site.hoursShort}</p>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[30rem]">
          <div
            aria-hidden
            className="absolute inset-0 rounded-[2rem] bg-isolator [background-image:linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(circle_at_center,black_55%,transparent_100%)]"
          />
          <Pruefplakette className="absolute inset-[9%]" />
        </div>
      </section>

      {/* Geräte-Laufband (Magic UI Marquee) */}
      <section aria-labelledby="devices-heading" className="bg-graphite py-8 text-white">
        <h2 id="devices-heading" className="mx-auto mb-4 max-w-6xl px-5 font-sans text-base font-medium text-white/70">
          Wir prüfen alles mit Stecker
        </h2>
        <Marquee className="[--duration:55s]">
          {devices.map((d) => (
            <span key={d} className="flex items-center gap-10 font-display text-4xl font-semibold text-white sm:text-5xl">
              {d}
              <span aria-hidden className="size-2.5 rounded-full bg-signal" />
            </span>
          ))}
        </Marquee>
      </section>

      {/* Leistungen */}
      <section aria-labelledby="leistungen" className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
        <h2 id="leistungen" className="text-5xl font-bold sm:text-6xl">Leistungen</h2>
        <ul className="mt-10 border-t-2 border-graphite">
          {services.map((s) => (
            <li key={s.slug} className="border-b border-line">
              <Link
                href={`/${s.slug}/`}
                className="group grid gap-4 py-8 transition-colors hover:bg-isolator/60 sm:grid-cols-[4rem_1fr_auto] sm:items-center sm:gap-8 sm:px-4"
              >
                <ServiceIcon name={s.icon} className="size-12 text-signal" />
                <div>
                  <h3 className="text-4xl font-bold">{s.title}</h3>
                  <p className="mt-2 max-w-[60ch] text-cable">{s.short}</p>
                  <p className="mt-1 text-sm font-medium text-graphite">{s.audience}</p>
                </div>
                <span className="flex items-center gap-1 font-semibold text-signal">
                  Mehr erfahren
                  <ArrowUpRight
                    aria-hidden
                    className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Ablauf – echte Reihenfolge, daher nummeriert */}
      <section aria-labelledby="ablauf" className="bg-isolator py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <h2 id="ablauf" className="text-5xl font-bold sm:text-6xl">So läuft eine Prüfung ab</h2>
          <ol className="relative mt-12 grid gap-10 md:grid-cols-4 md:gap-6">
            <span aria-hidden className="absolute left-5 top-5 hidden h-0.5 w-[calc(100%-2.5rem)] bg-graphite/15 md:block" />
            {steps.map((step, i) => (
              <li key={step.title} className="relative grid grid-cols-[2.5rem_1fr] gap-4 md:block">
                <span className="relative z-10 flex size-10 items-center justify-center rounded-full bg-graphite font-display text-xl font-bold text-white">
                  {i + 1}
                </span>
                <div className="md:mt-6">
                  <h3 className="text-2xl font-bold">{step.title}</h3>
                  <p className="mt-2 text-cable">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Über uns */}
      <section aria-labelledby="ueber" className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <h2 id="ueber" className="text-5xl font-bold sm:text-6xl">Ihr Prüfbetrieb in Greven</h2>
          <p className="mt-6 max-w-[60ch] text-lg text-cable">
            Schweifel Elektroservice ist ein Fachbetrieb für Elektroinstallation und Gerätesicherheit. Wir setzen
            ausschließlich zertifiziertes Fachpersonal ein und greifen auf die langjährige Erfahrung unseres
            Partnerbetriebs zurück.
          </p>
          <Link href="/ueber-uns/" className={cn(buttonVariants({ variant: "outline" }), "mt-8")}>
            Mehr über uns
          </Link>
        </div>
        <ul className="grid content-start gap-6">
          {[
            { icon: BadgeCheck, title: "Zertifiziertes Fachpersonal", text: "Jede Prüfung durch geschulte Elektrofachkräfte." },
            { icon: Users, title: site.partner, text: "Unser Partnerbetrieb für Hausgeräte." },
            { icon: MapPin, title: `${site.street}, ${site.zip} ${site.city}`, text: "Für Kunden in Greven und Umgebung." },
          ].map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4 border-l-4 border-signal pl-5">
              <Icon aria-hidden strokeWidth={1.75} className="mt-1 size-7 shrink-0 text-graphite" />
              <div>
                <p className="text-lg font-semibold">{title}</p>
                <p className="text-cable">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq" className="mx-auto max-w-4xl px-5 pb-20 lg:pb-28">
        <h2 id="faq" className="text-5xl font-bold sm:text-6xl">Häufige Fragen</h2>
        <div className="mt-8">
          <Faq items={faqs} />
        </div>
      </section>

      <CallBand />
    </>
  );
}
