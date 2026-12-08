import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { ServiceIcon } from "@/components/service-icon";
import { buttonVariants } from "@/components/ui/button";
import { services, site } from "@/lib/site";

type Props = { params: Promise<{ service: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ service: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service } = await params;
  const s = services.find((x) => x.slug === service);
  if (!s) return {};
  return { title: `${s.title} in Greven`, description: s.short, alternates: { canonical: `/${s.slug}/` } };
}

export default async function ServicePage({ params }: Props) {
  const { service } = await params;
  const s = services.find((x) => x.slug === service);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== s.slug);

  return (
    <>
      <section className="border-b border-line bg-isolator">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 md:grid-cols-[1fr_auto] md:items-end md:py-20">
          <div>
            <p className="font-medium text-signal">{s.audience}</p>
            <h1 className="mt-3 text-[clamp(2.75rem,7vw,4.75rem)] font-bold">{s.title}</h1>
            <p className="mt-5 max-w-[62ch] text-lg text-cable">{s.intro}</p>
            <a href={site.phoneHref} className={`${buttonVariants({ size: "lg" })} mt-8`}>
              <Phone /> {site.phone}
            </a>
          </div>
          <ServiceIcon name={s.icon} className="hidden size-40 text-signal/90 md:block" />
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-14 px-5 py-20 md:grid-cols-2">
        <div>
          <h2 className="text-4xl font-bold">Was wir prüfen</h2>
          <ul className="mt-6 space-y-4">
            {s.checks.map((c) => (
              <li key={c} className="flex gap-3">
                <Check aria-hidden className="mt-1 size-5 shrink-0 text-signal" strokeWidth={2.5} />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-4xl font-bold">Ihr Vorteil</h2>
          <ul className="mt-6 space-y-4">
            {s.benefits.map((b) => (
              <li key={b} className="border-l-4 border-graphite pl-4">{b}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="anfrage" className="bg-isolator py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="text-4xl font-bold">Angebot für {s.title} anfragen</h2>
            <p className="mt-4 text-cable">
              Schreiben Sie uns, was geprüft werden soll. Wir melden uns während unserer Bürozeiten ({site.hoursShort}).
            </p>
            <h3 className="mt-10 font-sans text-base font-semibold">Weitere Leistungen</h3>
            <ul className="mt-3 space-y-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/${o.slug}/`} className="font-semibold text-signal underline-offset-4 hover:underline">
                    {o.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <ContactForm defaultService={s.title} />
        </div>
      </section>
    </>
  );
}
