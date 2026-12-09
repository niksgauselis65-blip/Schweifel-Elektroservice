import Link from "next/link";
import { cn } from "@/lib/utils";

// SES-Logo von Schweifel Elektro Service als SVG nachgebaut (gelbes Sechseck, rote Initialen),
// damit es in jeder Größe scharf bleibt. Farben aus der Originaldatei: #FFDF42, #C7183F, #464652.

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path
        d="M50 4.5c2.4 0 4.7.6 6.8 1.8l30 17.3c4.2 2.4 6.8 6.9 6.8 11.8v29.2c0 4.9-2.6 9.4-6.8 11.8l-30 17.3a13.6 13.6 0 0 1-13.6 0l-30-17.3A13.6 13.6 0 0 1 6.4 64.6V35.4c0-4.9 2.6-9.4 6.8-11.8l30-17.3c2.1-1.2 4.4-1.8 6.8-1.8Z"
        fill="#FFDF42"
      />
      <text
        x="50"
        y="51"
        textAnchor="middle"
        dominantBaseline="central"
        fill="#C7183F"
        fontFamily="var(--font-barlow-condensed), sans-serif"
        fontWeight="700"
        fontSize="44"
        letterSpacing="-0.5"
      >
        SES
      </text>
    </svg>
  );
}

export function Logo({ inverse = false, className }: { inverse?: boolean; className?: string }) {
  return (
    <Link href="/" className={cn("flex shrink-0 items-center gap-2.5 whitespace-nowrap", className)}>
      <LogoMark className="size-11 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className={cn("font-sans text-[1.15rem] font-semibold tracking-[0.02em]", inverse ? "text-white" : "text-[#464652]")}>
          SCHWEIFEL
        </span>{" "}
        <span className={cn("mt-1 text-[0.6rem] font-medium tracking-[0.22em] sm:tracking-[0.32em]", inverse ? "text-white/65" : "text-[#74717c]")}>
          ELEKTRO SERVICE
        </span>
      </span>
      <span className="sr-only"> – zur Startseite</span>
    </Link>
  );
}
