import Link from "next/link";
import { ArrowDown, BadgeCheck, MapPin, Phone, Users } from "lucide-react";
import { Pruefplakette } from "@/components/pruefplakette";
import { CircuitField } from "@/components/circuit-field";
import { BlurWords, Magnetic, Reveal, Rise, ScrollWords, Tilt } from "@/components/motion";
import { CableSteps, ScrollMarquee, ServiceStack } from "@/components/sections";
import { Faq } from "@/components/faq";
import { CallBand } from "@/components/call-band";
import { buttonVariants } from "@/components/ui/button";
import { devices, faqs, services, site, steps } from "@/lib/site";
import { cn } from "@/lib/utils";

export default function Home() {
  const half = Math.ceil(devices.length / 2);
  return (
    <>
      {/* ---------- Hero: Platine unter Strom ---------- */}
      <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[var(--color-night)] text-white">
        <CircuitField />

        <div className="relative mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 px-5 pb-10 pt-32 lg:grid-cols-[1.15fr_1fr] lg:gap-4 lg:pt-28">
          <div>
            <Rise delay={0.05}>
              <p className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-sm text-white/80 backdrop-blur-md">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-signal opacity-75 motion-reduce:animate-none" />
                  <span className="relative inline-flex size-2 rounded-full bg-signal" />
                </span>
                <span>Prüfbetrieb in Greven, erreichbar <span className="whitespace-nowrap">{site.hoursShort}</span></span>
              </p>
            </Rise>

            <h1 className="mt-6 text-[clamp(3.1rem,8.4vw,6.4rem)] font-bold leading-[0.93] text-white">
              <BlurWords text="Elektroprüfung, die Ihren Betrieb sicher hält." delay={0.25} />
            </h1>

            <Rise delay={0.85}>
              <p className="mt-6 max-w-[46ch] text-lg text-white/70">
                DGUV V3 Prüfung, E-Check und Brandmeldeanlagen – durch zertifiziertes Fachpersonal, mit Prüfprotokoll
                und Plakette für jedes Gerät.
              </p>
            </Rise>

            <Rise delay={1.05} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Magnetic>
                <a
                  href={site.phoneHref}
                  className={cn(buttonVariants({ size: "lg" }), "w-full shadow-[0_0_40px_-6px_rgba(199,24,63,0.7)] sm:w-auto")}
                >
                  <Phone /> {site.phone}
                </a>
              </Magnetic>
              <Magnetic>
                <Link
                  href="/kontakt/"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "w-full border border-white/25 bg-white/[0.07] text-white backdrop-blur-md hover:bg-white/15 sm:w-auto"
                  )}
                >
                  Anfrage schreiben
                </Link>
              </Magnetic>
            </Rise>
          </div>

          <Tilt className="relative mx-auto aspect-square w-[min(84vw,30rem)]">
            <div aria-hidden className="absolute inset-[12%] rounded-full bg-signal/30 blur-[70px]" />
            <Pruefplakette className="absolute inset-[6%]" />
          </Tilt>
        </div>

        <Rise delay={1.4} className="relative mx-auto mb-6 hidden w-full max-w-6xl px-5 sm:block">
          <a href="#geraete" className="inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white">
            <ArrowDown aria-hidden className="size-4 animate-bounce motion-reduce:animate-none" /> Weiter scrollen
          </a>
        </Rise>
      </section>

      {/* ---------- Geräte: gegenläufige Laufbänder ---------- */}
      <section id="geraete" aria-labelledby="devices-heading" className="bg-[var(--color-night)] pb-24 pt-10 text-white">
        <h2 id="devices-heading" className="mx-auto mb-6 max-w-6xl px-5 font-sans text-lg font-medium text-white/60">
          Wir prüfen alles mit Stecker
        </h2>
        <ScrollMarquee rows={[devices.slice(0, half), devices.slice(half)]} />
      </section>

      {/* ---------- Leistungen: gestapelte Karten ---------- */}
      <section aria-labelledby="leistungen" className="bg-isolator">
        <div className="mx-auto max-w-6xl px-5 pt-24 lg:pt-32">
          <Reveal>
            <h2 id="leistungen" className="text-[clamp(3rem,8vw,6rem)] font-bold">Leistungen</h2>
            <p className="mt-4 max-w-[50ch] text-lg text-cable">Drei Prüfungen, ein Ansprechpartner – für Betriebe, Vermieter und Haushalte.</p>
          </Reveal>
          <ServiceStack services={services} />
        </div>
      </section>

      {/* ---------- Ablauf: Kabel lädt beim Scrollen ---------- */}
      <section aria-labelledby="ablauf" className="py-24 lg:py-32">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <h2 id="ablauf" className="text-[clamp(3rem,7vw,5.5rem)] font-bold">So läuft eine Prüfung ab</h2>
          </Reveal>
          <CableSteps steps={steps} />
        </div>
      </section>

      {/* ---------- Über uns: Wort-für-Wort-Aufhellen ---------- */}
      <section aria-labelledby="ueber" className="bg-[var(--color-night)] py-24 text-white lg:py-36">
        <div className="mx-auto max-w-6xl px-5">
          <h2 id="ueber" className="font-sans text-lg font-medium text-white/60">Ihr Prüfbetrieb in Greven</h2>
          <ScrollWords
            className="mt-6 max-w-[24ch] font-display text-[clamp(2.25rem,5.6vw,4.6rem)] font-semibold leading-[1.05] text-white"
            text="Wir prüfen, was bei Ihnen Strom führt. Mit zertifiziertem Fachpersonal, moderner Messtechnik und einem Protokoll, auf das Sie sich verlassen können."
            highlight={["zertifiziertem", "Fachpersonal", "Protokoll"]}
          />
          <ul className="mt-16 grid gap-8 md:grid-cols-3">
            {[
              { icon: BadgeCheck, title: "Zertifiziertes Fachpersonal", text: "Jede Prüfung durch geschulte Elektrofachkräfte." },
              { icon: Users, title: site.partner, text: "Unser Partnerbetrieb für Hausgeräte." },
              { icon: MapPin, title: `${site.street}, ${site.zip} ${site.city}`, text: "Für Kunden in Greven und Umgebung." },
            ].map(({ icon: Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={i * 0.1} className="border-t border-white/15 pt-6">
                <Icon aria-hidden strokeWidth={1.75} className="size-7 text-signal" />
                <p className="mt-4 text-lg font-semibold">{title}</p>
                <p className="mt-1 text-white/60">{text}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-12">
            <Link href="/ueber-uns/" className={cn(buttonVariants({ variant: "inverse" }))}>
              Mehr über uns
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section aria-labelledby="faq" className="mx-auto max-w-4xl px-5 py-24 lg:py-32">
        <Reveal>
          <h2 id="faq" className="text-[clamp(3rem,7vw,5rem)] font-bold">Häufige Fragen</h2>
        </Reveal>
        <Reveal className="mt-10" delay={0.1}>
          <Faq items={faqs} />
        </Reveal>
      </section>

      <CallBand />
    </>
  );
}
