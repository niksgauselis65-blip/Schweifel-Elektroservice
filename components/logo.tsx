import Link from "next/link";
import { cn } from "@/lib/utils";

// Platzhalter-Wortmarke. Das Original-Logo (branding.png) kann hier 1:1 ersetzt werden.
export function Logo({ inverse = false, className }: { inverse?: boolean; className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2.5", className)} aria-label="Schweifel Elektroservice – Startseite">
      <svg viewBox="0 0 32 32" className="size-9 shrink-0" aria-hidden>
        <circle cx="16" cy="16" r="16" fill="var(--color-signal)" />
        <circle cx="16" cy="16" r="10.5" fill="#fff" />
        <path d="M11.5 16.5l3 3 6-6.5" fill="none" stroke="var(--color-signal)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={cn("font-display text-[1.45rem] font-bold", inverse ? "text-white" : "text-graphite")}>Schweifel</span>
        <span className={cn("text-[0.8rem] font-medium", inverse ? "text-white/70" : "text-cable")}>Elektroservice GmbH</span>
      </span>
    </Link>
  );
}
