"use client";

// Animations-Bausteine nach MotionSites-Rezepten (MIT), umgesetzt mit Motion.
// Alle respektieren prefers-reduced-motion.

import { useEffect, useRef, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const; // ease-out-expo

/* ---------- Lenis Smooth Scroll ---------- */
let lenisInstance: Lenis | null = null;

export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.11 });
    lenisInstance = lenis;
    // Seitenhöhe neu messen, sobald Schriften und Bilder fertig sind –
    // sonst begrenzt Lenis Sprünge auf eine veraltete Höhe.
    const resize = () => lenis.resize();
    document.fonts?.ready.then(resize);
    window.addEventListener("load", resize);
    const t = setTimeout(resize, 1200);
    // Sprungmarken auf derselben Seite (#…) selbst übernehmen.
    // Lenis' eingebaute Anker-Logik kollidierte mit Next.js und landete teils falsch.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
      const a = (e.target as HTMLElement).closest?.('a[href^="#"]');
      const id = a?.getAttribute("href")?.slice(1);
      if (!id || !document.getElementById(id)) return;
      e.preventDefault();
      scrollToId(id);
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      clearTimeout(t);
      window.removeEventListener("load", resize);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);

  // Nach jedem Seitenwechsel: Höhe neu messen
  useEffect(() => {
    const id = requestAnimationFrame(() => lenisInstance?.resize());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}

/** Sanft zu einem Element scrollen – berücksichtigt die schwebende Navigation. */
export function scrollToId(id: string, offset = 104) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - offset;
  if (lenisInstance) lenisInstance.scrollTo(y);
  else window.scrollTo({ top: y, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}

/* ---------- Wort-für-Wort Blur-Rise (Hero-Headline) ---------- */
export function BlurWords({ text, className, delay = 0.15, stagger = 0.07 }: { text: string; className?: string; delay?: number; stagger?: number }) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="inline-block will-change-transform"
          initial={reduce ? false : { opacity: 0, y: 28, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.05, ease: EASE, delay: delay + i * stagger }}
        >
          {w}
          {i < words.length - 1 && " "}
        </motion.span>
      ))}
    </span>
  );
}

/* ---------- Einmalige Rise-Animation beim Laden ---------- */
export function Rise({ children, delay = 0, className, blur = false }: { children: ReactNode; delay?: number; className?: string; blur?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 22, ...(blur ? { filter: "blur(8px)" } : {}) }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.95, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Ruhiges Einblenden beim Scrollen ---------- */
export function Reveal({ children, delay = 0, className, as = "div" }: { children: ReactNode; delay?: number; className?: string; as?: "div" | "li" }) {
  const reduce = useReducedMotion();
  const Comp = as === "li" ? motion.li : motion.div;
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
}

/* ---------- Magnetischer Hover ---------- */
export function Magnetic({ children, strength = 3, padding = 60, className }: { children: ReactNode; strength?: number; padding?: number; className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 220, damping: 18, mass: 0.6 });
  const y = useSpring(0, { stiffness: 220, damping: 18, mass: 0.6 });

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const onMove = (e: PointerEvent) => {
      const r = wrap.current?.getBoundingClientRect();
      if (!r) return;
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const inside = Math.abs(dx) < r.width / 2 + padding && Math.abs(dy) < r.height / 2 + padding;
      x.set(inside ? dx / strength : 0);
      y.set(inside ? dy / strength : 0);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [padding, strength, x, y]);

  return (
    <div ref={wrap} className={cn("inline-flex", className)}>
      <motion.div style={{ x, y }} className="inline-flex w-full">
        {children}
      </motion.div>
    </div>
  );
}

/* ---------- 3D-Neigung zum Mauszeiger (Plakette) ---------- */
export function Tilt({ children, className, max = 14 }: { children: ReactNode; className?: string; max?: number }) {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rx = useSpring(useTransform(py, [-1, 1], [max, -max]), { stiffness: 120, damping: 14 });
  const ry = useSpring(useTransform(px, [-1, 1], [-max, max]), { stiffness: 120, damping: 14 });
  const tx = useSpring(useTransform(px, [-1, 1], [-14, 14]), { stiffness: 120, damping: 16 });
  const ty = useSpring(useTransform(py, [-1, 1], [-14, 14]), { stiffness: 120, damping: 16 });

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const onMove = (e: PointerEvent) => {
      px.set((e.clientX / innerWidth) * 2 - 1);
      py.set((e.clientY / innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [px, py]);

  return (
    <div className={className} style={{ perspective: 1000 }}>
      <motion.div style={{ rotateX: rx, rotateY: ry, x: tx, y: ty, transformStyle: "preserve-3d" }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}

/* ---------- Wort-für-Wort-Aufhellen beim Scrollen ---------- */
function ScrollWord({ word, i, n, progress, highlight }: { word: string; i: number; n: number; progress: MotionValue<number>; highlight: boolean }) {
  const opacity = useTransform(progress, [i / n - 0.1, i / n + 0.05], [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className={highlight ? "text-signal" : undefined}>
      {word}{" "}
    </motion.span>
  );
}

export function ScrollWords({ text, highlight = [], className }: { text: string; highlight?: string[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.35"] });
  const words = text.split(" ");
  if (reduce) return <p className={className}>{text}</p>;
  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <ScrollWord key={i} word={w} i={i} n={words.length} progress={scrollYProgress} highlight={highlight.includes(w.replace(/[.,]/g, ""))} />
        ))}
      </span>
    </p>
  );
}
