"use client";

import { useEffect, useRef } from "react";

// Hero-Hintergrund: Leiterbahnen wie auf einer Platine, durch die rote Strompulse laufen.
// Reines SVG + CSS-Animation (kein WebGL, kein Video) → leicht und schnell.
// Die Bahnen werden deterministisch erzeugt, damit Server- und Browser-HTML identisch sind.
// Technik-Vorlagen: MotionSites „Cursor-following spotlight reveal mask“ + „Texture overlays“.

const W = 1440;
const H = 900;

function prng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

type Trace = { d: string; end: [number, number]; dur: number; delay: number; pulse: boolean };

function buildTraces(): Trace[] {
  const rnd = prng(48268); // PLZ Greven
  const traces: Trace[] = [];
  const rows = 22;
  for (let i = 0; i < rows; i++) {
    const fromLeft = i % 2 === 0;
    let y = 30 + (i / rows) * (H - 60) + (rnd() - 0.5) * 30;
    let x = fromLeft ? -20 : W + 20;
    const dir = fromLeft ? 1 : -1;
    const pts: [number, number][] = [[x, y]];
    const reach = W * (0.25 + rnd() * 0.5);
    let travelled = 0;
    while (travelled < reach) {
      const run = 60 + rnd() * 200;
      x += dir * run;
      travelled += run;
      pts.push([x, y]);
      if (rnd() > 0.35 && travelled < reach) {
        const diag = 24 + rnd() * 56;
        const up = rnd() > 0.5 ? 1 : -1;
        x += dir * diag;
        y = Math.min(H - 20, Math.max(20, y + up * diag));
        travelled += diag;
        pts.push([x, y]);
      }
    }
    traces.push({
      d: "M" + pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" L"),
      end: [pts[pts.length - 1][0], pts[pts.length - 1][1]],
      dur: 3.2 + rnd() * 4,
      delay: -rnd() * 7,
      pulse: rnd() > 0.3,
    });
  }
  return traces;
}

const TRACES = buildTraces();
const PULSES = TRACES.filter((t) => t.pulse);

function Traces({ stroke, width, pads }: { stroke: string; width: number; pads?: boolean }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <g fill="none" stroke={stroke} strokeWidth={width} strokeLinejoin="round">
        {TRACES.map((t, i) => (
          <path key={i} d={t.d} />
        ))}
      </g>
      {pads && (
        <g fill="var(--color-night)" stroke={stroke} strokeWidth={width}>
          {TRACES.map((t, i) => (
            <circle key={i} cx={t.end[0]} cy={t.end[1]} r={5} />
          ))}
        </g>
      )}
    </svg>
  );
}

export function CircuitField() {
  const spot = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);

  // Animation anhalten, wenn der Hero nicht sichtbar ist (spart CPU und Akku).
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.toggleAttribute("data-paused", !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = spot.current;
    if (!el) return;
    if (!matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const host = el.parentElement!;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = host.getBoundingClientRect();
        el.style.setProperty("--x", `${e.clientX - r.left}px`);
        el.style.setProperty("--y", `${e.clientY - r.top}px`);
        el.style.opacity = "1";
      });
    };
    const onLeave = () => (el.style.opacity = "0");
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={root} className="circuit absolute inset-0 overflow-hidden" aria-hidden>
      {/* Grundebene: feine Bahnen */}
      <div className="absolute inset-0 animate-[settle_2.2s_cubic-bezier(.16,1,.3,1)_both] motion-reduce:animate-none">
        <Traces stroke="rgba(255,255,255,0.09)" width={1.4} pads />

        {/* Strompulse: breiter, transparenter Strich als Glow + heller Kern.
            Bewusst ohne SVG-Blur-Filter – der würde jedes Bild neu weichzeichnen und den Akku leeren. */}
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
          <g fill="none" stroke="var(--color-signal)" strokeLinecap="round">
            {PULSES.map((t, i) => (
              <g key={i} className="pulse-g">
                <path d={t.d} pathLength={1} strokeWidth={8} strokeOpacity={0.22} className="pulse" style={{ animationDuration: `${t.dur}s`, animationDelay: `${t.delay}s` }} />
                <path d={t.d} pathLength={1} strokeWidth={2.2} className="pulse" style={{ animationDuration: `${t.dur}s`, animationDelay: `${t.delay}s` }} />
              </g>
            ))}
          </g>
        </svg>
      </div>

      {/* Cursor-Spotlight: hellt die Platine rund um den Mauszeiger auf */}
      <div
        ref={spot}
        className="absolute inset-0 opacity-0 transition-opacity duration-500 [mask-image:radial-gradient(circle_240px_at_var(--x)_var(--y),black,transparent)]"
      >
        <Traces stroke="rgba(255,255,255,0.5)" width={1.4} pads />
      </div>

      {/* Lesbarkeit links + weicher Übergang nach unten */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--color-night)_0%,rgba(14,18,23,.86)_38%,rgba(14,18,23,.2)_70%,rgba(14,18,23,.5)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[var(--color-night)]" />
      {/* Filmkorn gegen Banding */}
      <div className="grain absolute inset-0 opacity-[0.06] mix-blend-overlay" />
    </div>
  );
}
