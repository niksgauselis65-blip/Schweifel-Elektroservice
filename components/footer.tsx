import Link from "next/link";
import { Logo } from "@/components/logo";
import { services, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-graphite text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo inverse />
          <p className="mt-4 max-w-xs text-sm">Elektroinstallateur und Betriebsmittelprüfer aus Greven.</p>
        </div>
        <div>
          <h2 className="font-sans text-sm font-semibold text-white">Leistungen</h2>
          <ul className="mt-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/${s.slug}/`} className="block py-1.5 hover:text-white">{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <address className="not-italic text-sm">
          <h2 className="font-sans text-sm font-semibold text-white">Kontakt</h2>
          <p className="mt-3">{site.street}<br />{site.zip} {site.city}</p>
          <a href={site.phoneHref} className="mt-2 block py-1.5 hover:text-white">{site.phone}</a>
          <a href={`mailto:${site.email}`} className="block py-1.5 hover:text-white">{site.email}</a>
        </address>
        <div className="text-sm">
          <h2 className="font-sans text-sm font-semibold text-white">Bürozeiten</h2>
          <p className="mt-3">{site.hours}</p>
          <ul className="mt-4">
            <li><Link href="/impressum/" className="block py-1.5 hover:text-white">Impressum</Link></li>
            <li><Link href="/datenschutzerklaerung/" className="block py-1.5 hover:text-white">Datenschutzerklärung</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-white/50">
          © {new Date().getFullYear()} {site.legalName}
        </p>
      </div>
    </footer>
  );
}
