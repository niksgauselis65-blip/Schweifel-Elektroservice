"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import { ServiceIcon } from "@/components/service-icon";
import type { Service } from "@/lib/site";
import { cn } from "@/lib/utils";

/* ---------- Gegenläufige Laufbänder, gekoppelt an den Scroll (MotionSites scroll.md #6) ---------- */
export function ScrollMarquee({ rows }: { rows: string[][] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const a = useTransform(scrollYProgress, [0, 1], ["-8%", "-32%"]);
  const b = useTransform(scrollYProgress, [0, 1], ["-32%", "-8%"]);

  return (
    <div ref={ref} className="grid gap-3 overflow-hidden py-6 sm:gap-5" aria-hidden>
      {rows.map((items, r) => (
        <motion.div
          key={r}
          style={reduce ? undefined : { x: r % 2 === 0 ? a : b }}
          className="flex w-max gap-6 whitespace-nowrap sm:gap-10"
        >
          {[...items, ...items, ...items].map((d, i) => (
            <span
              key={i}
              className={cn(
                "flex items-center gap-6 font-display text-[clamp(2.75rem,8vw,7rem)] font-bold leading-none sm:gap-10",
                r % 2 === 0 ? "text-white" : "text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.35)]"
              )}
            >
              {d}
              <span className="size-3 shrink-0 rounded-full bg-signal sm:size-4" />
            </span>
          ))}
        </motion.div>
      ))}
    </div>
  );
}

/* ---------- Gestapelte Karten, die beim Scrollen schrumpfen (MotionSites scroll.md #5) ---------- */
const cardTheme = [
  { card: "bg-white text-graphite border-2 border-graphite/10", muted: "text-cable", icon: "text-signal", link: "text-signal", check: "text-signal" },
  { card: "bg-[var(--color-night)] text-white border-2 border-white/10", muted: "text-white/65", icon: "text-signal", link: "text-white", check: "text-signal" },
  { card: "bg-signal text-white border-2 border-white/20", muted: "text-white", icon: "text-white", link: "text-white", check: "text-white" },
];

function StackCard({ s, i, n, progress }: { s: Service; i: number; n: number; progress: MotionValue<number> }) {
  const reduce = useReducedMotion();
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.04]);
  const t = cardTheme[i % cardTheme.length];
  return (
    <div className="sticky top-0 flex min-h-[88svh] items-start justify-center pt-24 md:pt-28">
      <motion.article
        style={{ scale: reduce ? 1 : scale, top: i * 26 }}
        className={cn(
          "relative flex min-h-[min(72svh,640px)] w-full origin-top flex-col justify-between overflow-hidden rounded-[2rem] p-6 shadow-[0_30px_60px_-30px_rgba(14,18,23,0.45)] sm:rounded-[2.75rem] sm:p-10 lg:p-14",
          t.card
        )}
      >
        <ServiceIcon
          name={s.icon}
          className={cn("pointer-events-none absolute -right-6 -top-6 size-48 opacity-[0.12] sm:size-80 lg:-right-10 lg:-top-10 lg:size-[26rem]", t.icon)}
        />
        <div className="relative">
          <p className={cn("text-sm font-medium sm:text-base", t.muted)}>{s.audience}</p>
          <h3 className="mt-3 text-[clamp(2.75rem,8vw,6.5rem)] font-bold leading-[0.92] text-inherit">{s.title}</h3>
          <p className={cn("mt-4 max-w-[46ch] text-base sm:text-lg", t.muted)}>{s.short}</p>
        </div>
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <ul className="hidden gap-2 text-sm min-[400px]:grid sm:text-base [@media(max-height:620px)]:hidden">
            {s.checks.slice(0, 3).map((c) => (
              <li key={c} className="flex gap-2.5">
                <Check aria-hidden strokeWidth={2.5} className={cn("mt-0.5 size-5 shrink-0", t.check)} />
                <span className="max-w-[48ch]">{c}</span>
              </li>
            ))}
          </ul>
          <Link
            href={`/${s.slug}/`}
            className={cn(
              "group inline-flex shrink-0 items-center gap-3 self-start rounded-full border-2 border-current py-2 pl-5 pr-2 font-semibold lg:self-auto",
              t.link
            )}
          >
            Details ansehen
            <span className="flex size-9 items-center justify-center rounded-full bg-current">
              <ArrowUpRight
                aria-hidden
                className={cn(
                  "size-5 transition-transform duration-300 group-hover:rotate-45",
                  i === 0 ? "text-white" : i === 1 ? "text-[var(--color-night)]" : "text-signal"
                )}
              />
            </span>
          </Link>
        </div>
      </motion.article>
    </div>
  );
}

export function ServiceStack({ services }: { services: Service[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <div ref={ref} className="relative pb-[8vh]">
      {services.map((s, i) => (
        <StackCard key={s.slug} s={s} i={i} n={services.length} progress={scrollYProgress} />
      ))}
    </div>
  );
}

/* ---------- Ablauf: das Kabel „lädt“ beim Scrollen bis zum nächsten Schritt ---------- */
function StepNode({ i, n, progress, children }: { i: number; n: number; progress: MotionValue<number>; children: React.ReactNode }) {
  const at = n === 1 ? 0 : i / (n - 1);
  const bg = useTransform(progress, [at - 0.04, at], ["#ffffff", "#c7183f"]);
  const color = useTransform(progress, [at - 0.04, at], ["#1d232b", "#ffffff"]);
  const ring = useTransform(progress, [at - 0.04, at], ["0 0 0 0 rgba(199,24,63,0)", "0 0 0 8px rgba(199,24,63,0.18)"]);
  const reduce = useReducedMotion();
  return (
    <motion.span
      style={reduce ? { backgroundColor: "#c7183f", color: "#fff" } : { backgroundColor: bg, color, boxShadow: ring }}
      className="relative z-10 flex size-11 items-center justify-center rounded-full border-2 border-graphite/15 font-display text-xl font-bold"
    >
      {children}
    </motion.span>
  );
}

export function CableSteps({ steps }: { steps: { title: string; text: string }[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.55"] });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const spark = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const n = steps.length;

  return (
    <ol ref={ref} className="relative mt-14 grid gap-12 md:grid-cols-4 md:gap-6">
      {/* Kabel horizontal (Desktop) */}
      <div aria-hidden className="absolute left-[22px] right-[calc((100%-4.5rem)/4-22px)] top-[21px] hidden h-[3px] rounded-full bg-graphite/10 md:block">
        <motion.div style={{ scaleX: reduce ? 1 : scaleX }} className="h-full origin-left rounded-full bg-signal" />
        {!reduce && (
          <motion.span
            style={{ left: spark }}
            className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal shadow-[0_0_18px_6px_rgba(199,24,63,0.55)]"
          />
        )}
      </div>
      {/* Kabel vertikal (Mobil) */}
      <div aria-hidden className="absolute bottom-6 left-[21px] top-6 w-[3px] rounded-full bg-graphite/10 md:hidden">
        <motion.div style={{ scaleY: reduce ? 1 : scaleX }} className="h-full w-full origin-top rounded-full bg-signal" />
      </div>

      {steps.map((step, i) => (
        <li key={step.title} className="relative grid grid-cols-[2.75rem_1fr] gap-5 md:block">
          <StepNode i={i} n={n} progress={scrollYProgress}>{i + 1}</StepNode>
          <div className="md:mt-7 md:pr-4">
            <h3 className="text-3xl font-bold">{step.title}</h3>
            <p className="mt-2 text-cable">{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
