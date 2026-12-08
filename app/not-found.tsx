import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-28">
      <h1 className="text-6xl font-bold">Seite nicht gefunden</h1>
      <p className="mt-4 text-lg text-cable">Die Adresse gibt es auf dieser Website nicht. Über die Startseite finden Sie alle Leistungen.</p>
      <Link href="/" className={`${buttonVariants()} mt-8`}>Zur Startseite</Link>
    </section>
  );
}
