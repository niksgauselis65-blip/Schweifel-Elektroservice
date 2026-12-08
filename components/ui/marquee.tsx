// Basierend auf Magic UI Marquee (MIT) – reines CSS, kein JavaScript zur Laufzeit.
import { cn } from "@/lib/utils";

type MarqueeProps = React.HTMLAttributes<HTMLDivElement> & {
  pauseOnHover?: boolean;
  repeat?: number;
};

export function Marquee({ className, children, pauseOnHover = true, repeat = 2, ...props }: MarqueeProps) {
  return (
    <div
      {...props}
      className={cn("group flex overflow-hidden [--duration:45s] [--gap:2.5rem] [gap:var(--gap)]", className)}
    >
      {Array.from({ length: repeat }).map((_, i) => (
        <div
          key={i}
          aria-hidden={i > 0}
          className={cn(
            "flex shrink-0 animate-marquee justify-around [gap:var(--gap)] motion-reduce:animate-none",
            pauseOnHover && "group-hover:[animation-play-state:paused]"
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
