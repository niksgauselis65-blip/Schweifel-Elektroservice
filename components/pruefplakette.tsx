"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

// Animierte Prüfplakette – das zentrale Motiv der Seite.
// Zeigt den nächsten Prüftermin (heute + 12 Monate). Wird erst im Browser berechnet,
// damit der statische Export kein veraltetes Datum enthält.

const SIZE = 400;
const C = SIZE / 2;
const R_OUTER = 192;
const R_BAND_OUT = 168;
const R_BAND_IN = 124;
const R_CENTER = 112;

function polar(r: number, deg: number) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return { x: C + r * Math.cos(rad), y: C + r * Math.sin(rad) };
}

function segmentPath(i: number) {
  const gap = 1.6;
  const a0 = i * 30 + gap;
  const a1 = (i + 1) * 30 - gap;
  const p0 = polar(R_BAND_OUT, a0);
  const p1 = polar(R_BAND_OUT, a1);
  const p2 = polar(R_BAND_IN, a1);
  const p3 = polar(R_BAND_IN, a0);
  return `M${p0.x},${p0.y} A${R_BAND_OUT},${R_BAND_OUT} 0 0 1 ${p1.x},${p1.y} L${p2.x},${p2.y} A${R_BAND_IN},${R_BAND_IN} 0 0 0 ${p3.x},${p3.y} Z`;
}

export function Pruefplakette({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const [due, setDue] = useState<{ month: number; year: number } | null>(null);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const d = new Date();
    setDue({ month: d.getMonth() + 1, year: d.getFullYear() + 1 });
  }, []);

  // Monatsring läuft einmal bis zum Prüfmonat – ein einziger, orchestrierter Moment.
  useEffect(() => {
    if (!due) return;
    if (reduce) {
      setLit(due.month);
      return;
    }
    let n = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      n += 1;
      setLit(n);
      if (n < due.month) timer = setTimeout(tick, 70);
    };
    timer = setTimeout(tick, 750);
    return () => clearTimeout(timer);
  }, [due, reduce]);

  const settled = due !== null && lit === due.month;

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { scale: 1.18, rotate: -18, opacity: 0 }}
      animate={{ scale: 1, rotate: -6, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 18, mass: 0.9, delay: 0.15 }}
    >
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        role="img"
        aria-label={
          due ? `Prüfplakette: nächste Prüfung ${String(due.month).padStart(2, "0")}/${due.year}` : "Prüfplakette"
        }
        className="h-full w-full drop-shadow-[0_18px_30px_rgba(29,35,43,0.22)]"
      >
        <defs>
          <path
            id="plakette-text"
            d={`M ${C - 177},${C} A 177,177 0 1 1 ${C + 177},${C}`}
            fill="none"
          />
        </defs>

        <circle cx={C} cy={C} r={R_OUTER} fill="var(--color-signal)" />
        <circle cx={C} cy={C} r={R_BAND_OUT + 2} fill="#fff" />

        {Array.from({ length: 12 }).map((_, i) => {
          const on = i + 1 <= lit;
          const isDue = due && i + 1 === due.month && settled;
          const label = polar((R_BAND_OUT + R_BAND_IN) / 2, i * 30 + 15);
          return (
            <g key={i}>
              <path
                d={segmentPath(i)}
                fill={isDue ? "var(--color-graphite)" : on ? "var(--color-signal-soft)" : "var(--color-isolator)"}
                style={{ transition: "fill 180ms ease-out" }}
              />
              <text
                x={label.x}
                y={label.y}
                textAnchor="middle"
                dominantBaseline="central"
                className="font-display"
                fontSize="22"
                fontWeight="700"
                fill={isDue ? "#fff" : "var(--color-graphite)"}
              >
                {i + 1}
              </text>
            </g>
          );
        })}

        <circle cx={C} cy={C} r={R_CENTER} fill="#fff" stroke="var(--color-line)" strokeWidth="2" />

        <text x={C} y={C - 46} textAnchor="middle" fontSize="17" fontWeight="500" fill="var(--color-cable)">
          Nächste Prüfung
        </text>
        <text
          x={C}
          y={C + 18}
          textAnchor="middle"
          className="font-display"
          fontSize="78"
          fontWeight="700"
          fill="var(--color-graphite)"
        >
          {due ? due.year : " "}
        </text>

        <motion.path
          d={`M ${C - 22} ${C + 52} l 14 14 l 30 -30`}
          fill="none"
          stroke="var(--color-signal)"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: settled ? 1 : 0 }}
          transition={{ duration: reduce ? 0 : 0.45, ease: "easeOut" }}
        />

        <text fontSize="15.5" fontWeight="600" fill="#fff" letterSpacing="1.2">
          <textPath href="#plakette-text" startOffset="50%" textAnchor="middle">
            Schweifel Elektroservice • Geprüft nach DGUV V3
          </textPath>
        </text>
      </svg>
    </motion.div>
  );
}
