import { House, PlugZap, Siren } from "lucide-react";
import type { Service } from "@/lib/site";

const map = { plug: PlugZap, home: House, siren: Siren } as const;

export function ServiceIcon({ name, className }: { name: Service["icon"]; className?: string }) {
  const Icon = map[name];
  return <Icon className={className} strokeWidth={1.75} aria-hidden />;
}
