"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Phone } from "lucide-react";
import { Logo } from "@/components/logo";
import { buttonVariants } from "@/components/ui/button";
import { services, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const nav = [
  ...services.map((s) => ({ href: `/${s.slug}/`, label: s.title })),
  { href: "/ueber-uns/", label: "Über uns" },
  { href: "/kontakt/", label: "Kontakt" },
];

const EASE = [0.16, 1, 0.3, 1] as const;

// Schwebende Glas-Pille (MotionSites „Floating pill navigation“),
// blendet sich beim Runterscrollen aus und beim Hochscrollen wieder ein.
export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > 160 && y > prev);
  });

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: hidden && !open ? -110 : 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="fixed inset-x-3 top-3 z-50 sm:inset-x-5 sm:top-4"
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 rounded-full border border-white/70 bg-white/[0.93] pl-4 pr-2 shadow-[0_10px_30px_-12px_rgba(14,18,23,0.35)] backdrop-blur-xl sm:pl-6">
          <Logo />

          <nav aria-label="Hauptnavigation" className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              {nav.map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href} className="relative">
                    {active && (
                      <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-graphite/[0.07]" transition={{ duration: 0.45, ease: EASE }} />
                    )}
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn("relative block rounded-full px-3.5 py-2 text-[0.95rem] font-medium text-cable transition-colors hover:text-graphite", active && "text-graphite")}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5">
            <a href={site.phoneHref} className={cn(buttonVariants({ size: "sm" }), "hidden rounded-full sm:inline-flex")}>
              <Phone /> {site.phone}
            </a>
            <a href={site.phoneHref} className={cn(buttonVariants({ size: "icon" }), "rounded-full sm:hidden")} aria-label={`Anrufen: ${site.phone}`}>
              <Phone />
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="relative flex size-11 items-center justify-center rounded-full hover:bg-isolator lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Menü schließen" : "Menü öffnen"}
            >
              {/* Burger, der sich zum X morpht */}
              <span aria-hidden className="relative block h-3.5 w-5">
                <span className={cn("absolute left-0 top-0 h-0.5 w-5 rounded bg-graphite transition-transform duration-300", open && "translate-y-[6px] rotate-45")} />
                <span className={cn("absolute bottom-0 left-0 h-0.5 w-5 rounded bg-graphite transition-transform duration-300", open && "-translate-y-[6px] -rotate-45")} />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "circle(0% at calc(100% - 3rem) 3rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 3rem) 3rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 3rem) 3rem)" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[var(--color-night)] px-6 pb-10 pt-28 text-white lg:hidden"
          >
            <nav aria-label="Mobile Navigation">
              <ul>
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.7, ease: EASE, delay: 0.15 + i * 0.06 }}
                    className="border-b border-white/10"
                  >
                    <Link href={item.href} className="flex items-center justify-between py-4 font-display text-[2.6rem] font-bold leading-none">
                      {item.label}
                      {pathname === item.href && <span className="size-3 rounded-full bg-signal" />}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }} className="mt-10">
              <a href={site.phoneHref} className={cn(buttonVariants({ size: "lg" }), "w-full rounded-full")}>
                <Phone /> {site.phone}
              </a>
              <p className="mt-4 text-center text-sm text-white/60">{site.hours}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
