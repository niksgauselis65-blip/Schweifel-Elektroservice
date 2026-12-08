import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Impressum", robots: { index: false } };

export default function Impressum() {
  return (
    <>
      <PageHero title="Impressum" />
      <section className="mx-auto max-w-3xl space-y-6 px-5 py-16">
        <p><strong>{site.legalName}</strong><br />{site.street}<br />{site.zip} {site.city}</p>
        <p>Telefon: {site.phone}<br />E-Mail: {site.email}</p>
        <p>Vertreten durch den Geschäftsführer: {site.director}</p>
        <p>Registergericht: {site.registerCourt}<br />Registernummer: {site.registerNumber}</p>
        <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: {site.vatId}</p>
        <p>Zuständige Kammer: {site.chamber}</p>
      </section>
    </>
  );
}
