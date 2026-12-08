"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export function Redirect({ to }: { to: string }) {
  const router = useRouter();
  useEffect(() => router.replace(to), [router, to]);
  return (
    <p className="mx-auto max-w-6xl px-5 py-20">
      Diese Seite ist umgezogen: <Link href={to} className="font-semibold text-signal underline">weiter</Link>
    </p>
  );
}
