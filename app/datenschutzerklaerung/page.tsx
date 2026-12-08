import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { LegalDocument, type LegalSection } from "@/components/legal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Datenschutzerklärung", robots: { index: false } };

// Zugeschnitten auf diese Website: statisch, keine Cookies, kein Tracking, keine eingebetteten Drittdienste,
// Schriften lokal, Kontakt per Telefon/E-Mail. Vor dem Livegang vom Betrieb freigeben lassen.
// HOSTING: Abschnitt „hosting“ anpassen, falls die Seite nicht mehr über GitHub Pages läuft.

const sections: LegalSection[] = [
  {
    id: "ueberblick",
    title: "Auf einen Blick",
    body: (
      <>
        <p>
          Diese Website ist bewusst sparsam gebaut. Sie setzt <strong>keine Cookies</strong>, nutzt{" "}
          <strong>keine Analyse- oder Tracking-Dienste</strong> und bindet keine Karten, Videos oder Schriften von
          Drittanbietern ein.
        </p>
        <ul>
          <li>Beim Aufruf verarbeitet der Hosting-Anbieter technisch notwendige Verbindungsdaten.</li>
          <li>Wenn Sie uns anrufen oder schreiben, verwenden wir Ihre Angaben, um Ihre Anfrage zu bearbeiten.</li>
          <li>Sie haben jederzeit Rechte auf Auskunft, Berichtigung, Löschung und Beschwerde.</li>
        </ul>
      </>
    ),
  },
  {
    id: "verantwortlicher",
    title: "Verantwortlicher",
    body: (
      <>
        <p>Verantwortlich für die Datenverarbeitung auf dieser Website ist:</p>
        <address>
          <strong>{site.legalName}</strong>
          <br />
          {site.street}, {site.zip} {site.city}
          <br />
          Telefon: <a href={site.phoneHref}>{site.phone}</a>
          <br />
          E-Mail: <a href={`mailto:${site.email}`}>{site.email}</a>
        </address>
        <p>Vertreten durch den Geschäftsführer {site.director}.</p>
      </>
    ),
  },
  {
    id: "hosting",
    title: "Hosting und Server-Logfiles",
    body: (
      <>
        <p>
          Diese Website wird über <strong>GitHub Pages</strong> bereitgestellt, einen Dienst der GitHub Inc., 88
          Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. Beim Aufruf der Seite verarbeitet GitHub
          technisch notwendige Daten, insbesondere:
        </p>
        <ul>
          <li>IP-Adresse des anfragenden Geräts</li>
          <li>Datum und Uhrzeit des Abrufs</li>
          <li>aufgerufene Seite bzw. Datei</li>
          <li>Browsertyp, Betriebssystem und Referrer-URL</li>
        </ul>
        <p>
          Die Verarbeitung ist erforderlich, um die Website sicher und stabil auszuliefern (Art. 6 Abs. 1 lit. f
          DSGVO). Dabei können Daten in die USA übertragen werden. GitHub ist nach dem EU-US Data Privacy Framework
          zertifiziert; die Übermittlung stützt sich auf den Angemessenheitsbeschluss der EU-Kommission.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies, Schriften und Drittdienste",
    body: (
      <>
        <p>
          Wir setzen keine Cookies und keine vergleichbaren Speichertechniken ein. Ein Cookie-Banner ist deshalb
          nicht nötig.
        </p>
        <p>
          Die Schriftarten (Barlow) werden direkt von unserem Server geladen. Es besteht keine Verbindung zu Google
          Fonts oder anderen Schriftdiensten. Für die Anfahrt verlinken wir auf OpenStreetMap; Daten werden erst
          übertragen, wenn Sie den Link anklicken und die Seite von OpenStreetMap öffnen.
        </p>
      </>
    ),
  },
  {
    id: "kontakt",
    title: "Kontakt per Telefon, E-Mail und Formular",
    body: (
      <>
        <p>
          Wenn Sie uns anrufen oder eine E-Mail schreiben, verarbeiten wir Ihre Angaben (z. B. Name,
          Kontaktdaten, Inhalt der Anfrage), um Ihr Anliegen zu bearbeiten und Ihnen ein Angebot zu machen.
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn Ihre Anfrage mit einem Vertrag zusammenhängt, sonst
          unser berechtigtes Interesse an der Beantwortung (Art. 6 Abs. 1 lit. f DSGVO).
        </p>
        <h3>Kontaktformular</h3>
        <p>
          Das Formular auf dieser Website sendet selbst keine Daten. Beim Absenden öffnet sich Ihr E-Mail-Programm
          mit einer vorausgefüllten Nachricht. Erst wenn Sie diese E-Mail abschicken, erhalten wir Ihre Angaben.
        </p>
        <p>
          Wir löschen Ihre Anfrage, sobald sie erledigt ist, es sei denn, gesetzliche Aufbewahrungspflichten
          (z. B. aus Handels- oder Steuerrecht) stehen dem entgegen.
        </p>
      </>
    ),
  },
  {
    id: "rechte",
    title: "Ihre Rechte",
    body: (
      <>
        <p>Sie haben gegenüber uns jederzeit folgende Rechte bezüglich Ihrer personenbezogenen Daten:</p>
        <ul>
          <li>Auskunft über die gespeicherten Daten (Art. 15 DSGVO)</li>
          <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
          <li>Löschung (Art. 17 DSGVO) und Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
          <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
          <li>Widerspruch gegen Verarbeitungen auf Grundlage berechtigter Interessen (Art. 21 DSGVO)</li>
          <li>Widerruf einer erteilten Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO)</li>
        </ul>
        <p>
          Eine formlose Nachricht an <a href={`mailto:${site.email}`}>{site.email}</a> genügt.
        </p>
      </>
    ),
  },
  {
    id: "beschwerde",
    title: "Beschwerderecht",
    body: (
      <>
        <p>
          Sie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren. Für uns zuständig ist:
        </p>
        <address>
          <strong>Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen</strong>
          <br />
          Kavalleriestraße 2–4, 40213 Düsseldorf
          <br />
          <a href="https://www.ldi.nrw.de" target="_blank" rel="noopener noreferrer">www.ldi.nrw.de</a>
        </address>
      </>
    ),
  },
  {
    id: "sicherheit",
    title: "SSL-/TLS-Verschlüsselung",
    body: (
      <p>
        Diese Website wird ausschließlich verschlüsselt über HTTPS ausgeliefert. Sie erkennen das am Schloss-Symbol
        in der Adresszeile Ihres Browsers.
      </p>
    ),
  },
];

export default function Datenschutz() {
  return (
    <>
      <PageHero title="Datenschutzerklärung">
        Kurz gesagt: keine Cookies, kein Tracking, keine Drittanbieter. Hier steht im Detail, welche Daten wann
        verarbeitet werden.
      </PageHero>
      <LegalDocument sections={sections} updated="Dezember 2026" />
    </>
  );
}
