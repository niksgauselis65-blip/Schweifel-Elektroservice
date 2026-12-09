"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { scrollToId } from "@/components/motion";

export type LegalSection = { id: string; title: string; body: ReactNode };

// Rechtstexte: links ein mitlaufendes Inhaltsverzeichnis (Desktop), rechts gut lesbare Abschnitte.
export function LegalDocument({ sections, updated }: { sections: LegalSection[]; updated?: string }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -60% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[16rem_1fr] lg:gap-16 lg:py-24">
      <nav aria-label="Inhalt" className="lg:sticky lg:top-28 lg:self-start">
        <p className="text-sm font-semibold text-graphite">Inhalt</p>
        <ol className="mt-4 space-y-1 border-l-2 border-line">
          {sections.map((s, i) => {
            const on = active === s.id;
            return (
              <li key={s.id} className="relative">
                {on && <motion.span layoutId="toc-bar" className="absolute -left-[2px] top-0 h-full w-[2px] bg-signal" />}
                <a
                  href={`#${s.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId(s.id);
                  }}
                  className={cn(
                    "flex gap-3 py-1.5 pl-4 text-[0.95rem] text-cable transition-colors hover:text-graphite",
                    on && "font-semibold text-graphite"
                  )}
                >
                  <span className="w-5 shrink-0 tabular-nums text-cable">{i + 1}.</span>
                  {s.title}
                </a>
              </li>
            );
          })}
        </ol>
        {updated && <p className="mt-6 text-sm text-cable">Stand: {updated}</p>}
      </nav>

      <div className="max-w-[68ch]">
        {sections.map((s, i) => (
          <section key={s.id} id={s.id} className="scroll-mt-28 border-b border-line py-10 first:pt-0 last:border-0">
            <h2 className="flex items-baseline gap-4 text-[2rem] font-bold sm:text-[2.4rem]">
              <span className="font-display text-xl text-signal">{String(i + 1).padStart(2, "0")}</span>
              {s.title}
            </h2>
            <div className="legal-prose mt-5">{s.body}</div>
          </section>
        ))}
      </div>
    </div>
  );
}
