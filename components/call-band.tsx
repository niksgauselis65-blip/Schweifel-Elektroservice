import Link from "next/link";
import { Phone } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function CallBand() {
  return (
    <section className="bg-signal text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-16 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-4xl font-bold text-white sm:text-5xl">Prüftermin vereinbaren</h2>
          <a
            href={site.phoneHref}
            className="mt-4 block font-display text-[clamp(3rem,11vw,6.5rem)] font-bold leading-none tracking-tight text-white decoration-white/40 decoration-4 underline-offset-8 hover:underline"
          >
            {site.phone}
          </a>
          <p className="mt-4 text-white/85">{site.hours}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
          <a href={site.phoneHref} className={cn(buttonVariants({ variant: "inverse", size: "lg" }))}>
            <Phone /> Jetzt anrufen
          </a>
          <Link
            href="/kontakt/"
            className={cn(buttonVariants({ size: "lg" }), "border-2 border-white/70 bg-transparent hover:bg-white/10")}
          >
            Anfrage schreiben
          </Link>
        </div>
      </div>
    </section>
  );
}
