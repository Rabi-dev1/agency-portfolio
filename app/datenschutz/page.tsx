import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/datenschutz" },
  title: "Datenschutzerklärung – Teutopilot",
  description: "Datenschutzerklärung gemäß DSGVO für teutopilot.de",
};

export default function DatenschutzPage() {
  return (
    <main className="py-20 px-6 bg-white">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-2">Datenschutzerklärung</h1>
        <p className="text-slate-500 mb-10">Stand: Mai 2026 · gemäß DSGVO & BDSG</p>

        <div className="space-y-10 text-slate-700">

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">1. Verantwortlicher</h2>
            <address className="not-italic leading-relaxed">
              <strong>Gharbi Mshko</strong><br />
              Teutopilot<br />
              E-Mail:{" "}
              <a href="mailto:hallo@teutopilot.de" className="text-blue-700 hover:underline">
                hallo@teutopilot.de
              </a>
            </address>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">2. Erhebung und Verarbeitung personenbezogener Daten</h2>
            <p className="leading-relaxed">
              Personenbezogene Daten werden auf dieser Website nur im technisch notwendigen Umfang
              erhoben. In keinem Fall werden die erhobenen Daten verkauft. Eine Weitergabe an Dienstleister
              (Hosting, E-Mail-Versand, KI-Assistent) erfolgt nur, soweit dies zur Bereitstellung
              der Website erforderlich ist; Einzelheiten finden Sie in den folgenden Abschnitten.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">3. Server-Log-Dateien</h2>
            <p className="leading-relaxed">
              Der Hosting-Anbieter dieser Website erhebt und speichert automatisch Informationen in
              sogenannten Server-Log-Dateien, die Ihr Browser automatisch übermittelt. Dies sind:
              Browsertyp und -version, verwendetes Betriebssystem, Referrer-URL, Hostname des
              zugreifenden Rechners, Uhrzeit der Serveranfrage sowie IP-Adresse. Diese Daten sind
              nicht bestimmten Personen zuordenbar. Eine Zusammenführung dieser Daten mit anderen
              Datenquellen wird nicht vorgenommen.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">4. Kontaktformular</h2>
            <p className="leading-relaxed">
              Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem
              Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung
              der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Der Versand der Anfrage an uns erfolgt per E-Mail über einen
              E-Mail-Dienstleister (Google Gmail, Google Ireland Ltd.). Darüber hinaus geben wir diese Daten
              nicht ohne Ihre Einwilligung weiter. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO
              (Vertragsanbahnung) bzw. Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">5. Cookies</h2>
            <p className="leading-relaxed">
              Diese Website verwendet ausschließlich technisch notwendige Cookies, die für den Betrieb
              der Website erforderlich sind. Es werden keine Marketing- oder Tracking-Cookies gesetzt.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">6. Ihre Rechte</h2>
            <p className="leading-relaxed mb-3">
              Sie haben gegenüber uns folgende Rechte hinsichtlich der Sie betreffenden
              personenbezogenen Daten:
            </p>
            <ul className="list-disc list-inside space-y-1 leading-relaxed">
              <li>Recht auf Auskunft (Art. 15 DSGVO)</li>
              <li>Recht auf Berichtigung (Art. 16 DSGVO)</li>
              <li>Recht auf Löschung (Art. 17 DSGVO)</li>
              <li>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
              <li>Recht auf Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
              <li>Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li>
            </ul>
            <p className="mt-3 leading-relaxed">
              Sie haben zudem das Recht, sich bei einer Datenschutz-Aufsichtsbehörde über die
              Verarbeitung Ihrer personenbezogenen Daten durch uns zu beschweren.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">7. Hosting</h2>
            <p className="leading-relaxed">
              Diese Website wird bei Vercel Inc., 340 Pine Street, Suite 900, San Francisco,
              California 94104, USA gehostet. Vercel ist EU-Standard-Contractual-Clauses-konform.
              Weitere Informationen finden Sie unter{" "}
              <a
                href="https://vercel.com/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                vercel.com/legal/privacy-policy
              </a>
              .
            </p>
            <p className="leading-relaxed mt-3">
              Zur anonymen Reichweitenmessung nutzen wir Vercel Web Analytics. Dabei werden
              keine Cookies gesetzt und keine personenbezogenen Profile erstellt; erfasst werden
              nur aggregierte Seitenaufrufe. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO
              (berechtigtes Interesse an der Optimierung unseres Angebots).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">8. KI-Assistent „Pilo“ (Chat)</h2>
            <p className="leading-relaxed">
              Auf dieser Website können Sie mit unserem KI-Assistenten „Pilo“ chatten. Wenn Sie eine
              Nachricht senden, wird der Chatverlauf zur Beantwortung an die OpenAI, L.L.C. (USA)
              übermittelt und dort verarbeitet. Bitte geben Sie im Chat keine sensiblen
              personenbezogenen Daten ein. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO
              (berechtigtes Interesse an einer schnellen Beantwortung von Anfragen) bzw. Art. 6 Abs. 1
              lit. b DSGVO. Die Übermittlung in die USA erfolgt auf Grundlage von
              EU-Standardvertragsklauseln bzw. des EU-US Data Privacy Framework.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">9. WhatsApp-Kontakt</h2>
            <p className="leading-relaxed">
              Wenn Sie uns über den WhatsApp-Link kontaktieren, öffnet sich die App bzw. Website von
              WhatsApp (Meta). Ab diesem Zeitpunkt gelten die Datenschutzbestimmungen von WhatsApp.
              Wir verarbeiten Ihre Nachricht und Telefonnummer ausschließlich zur Beantwortung Ihrer
              Anfrage (Art. 6 Abs. 1 lit. b bzw. f DSGVO).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">10. Aktualität dieser Datenschutzerklärung</h2>
            <p className="leading-relaxed">
              Wir behalten uns vor, diese Datenschutzerklärung gelegentlich anzupassen, damit sie
              stets den aktuellen rechtlichen Anforderungen entspricht oder um Änderungen unserer
              Leistungen in der Datenschutzerklärung umzusetzen.
            </p>
          </section>

        </div>
      </div>
    </main>
  );
}
