import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/ueber-mich" },
  title: "Über mich – Gharbi Mshko | Teutopilot Bielefeld",
  description:
    "Gharbi Mshko, Inhaber von Teutopilot in Bielefeld: Websites, KI-Chatbots und WhatsApp-Automatisierung für lokale Unternehmen in OWL – mit direktem, persönlichem Kontakt.",
  openGraph: {
    title: "Über mich – Gharbi Mshko | Teutopilot Bielefeld",
    description: "Persönlicher Ansprechpartner für Websites und KI-Chatbots in Bielefeld & OWL.",
    url: "https://teutopilot.de/ueber-mich",
    siteName: "Teutopilot",
    locale: "de_DE",
    type: "profile",
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Gharbi Mshko",
  jobTitle: "Inhaber, Teutopilot",
  url: "https://teutopilot.de/ueber-mich",
  image: "https://teutopilot.de/gharbi.jpg",
  worksFor: { "@type": "Organization", name: "Teutopilot", url: "https://teutopilot.de" },
  address: { "@type": "PostalAddress", addressLocality: "Bielefeld", addressCountry: "DE" },
};

export default function UeberMichPage() {
  return (
    <main className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      <section className="py-16 md:py-24 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-5 gap-10 md:gap-14 items-center">
          <div className="md:col-span-2">
            <Image
              src="/gharbi.jpg"
              alt="Gharbi Mshko, Inhaber von Teutopilot in Bielefeld"
              width={640}
              height={800}
              priority
              className="w-full max-w-sm mx-auto aspect-[4/5] object-cover object-top rounded-3xl shadow-xl"
            />
          </div>
          <div className="md:col-span-3">
            <p className="text-blue-700 font-semibold text-sm uppercase tracking-widest mb-3">Über mich</p>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-5">Hallo, ich bin Gharbi.</h1>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                Ich bin der Inhaber von Teutopilot und komme aus Bielefeld. Ich baue Websites, KI-Chatbots und
                WhatsApp-Automatisierungen für kleine und mittlere Unternehmen in Bielefeld und Ostwestfalen-Lippe.
              </p>
              <p>
                Mir ist wichtig, dass Sie nicht bei einer anonymen Agentur landen. Sie sprechen von Anfang an direkt
                mit mir – per WhatsApp, E-Mail, Telefon oder auf Wunsch persönlich bei Ihnen vor Ort.
              </p>
              <p>
                Für Juweliere und ein Restaurant in der Region habe ich Websites umgesetzt, die schnell laden, auf dem
                Handy gut aussehen und Kunden den Kontakt leicht machen, zum Beispiel mit Terminformular. Zusätzlich
                entwickle ich Chatbots, die häufige Fragen auch abends und am Wochenende beantworten.
              </p>
            </div>

            <ul className="mt-8 grid sm:grid-cols-3 gap-4 text-sm">
              {[
                { t: "Direkter Draht", d: "Ein fester Ansprechpartner statt Ticket-System." },
                { t: "Lokal in OWL", d: "Persönliche Termine in Bielefeld und Umgebung." },
                { t: "Verständlich", d: "Klare Absprachen, kein Fachchinesisch." },
              ].map(({ t, d }) => (
                <li key={t} className="bg-slate-50 border border-slate-100 rounded-xl p-4">
                  <p className="font-bold text-slate-900 mb-1">{t}</p>
                  <p className="text-slate-500">{d}</p>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="https://wa.me/4917687910568"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold text-sm px-6 py-3 rounded-xl text-center transition-colors"
              >
                Per WhatsApp schreiben
              </a>
              <a
                href="tel:+4917687910568"
                className="bg-white border border-slate-200 hover:border-blue-300 text-slate-800 font-semibold text-sm px-6 py-3 rounded-xl text-center transition-colors"
              >
                Anrufen: 0176 87910568
              </a>
              <Link
                href="/contact"
                className="bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm px-6 py-3 rounded-xl text-center transition-colors"
              >
                Kontaktformular
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
