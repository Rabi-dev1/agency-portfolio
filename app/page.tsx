import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "KI-Chatbot & WhatsApp-Automatisierung Bielefeld | Teutopilot",
  description:
    "KI-Chatbots und WhatsApp-Marketing für Fahrschulen, Handwerker und lokale Unternehmen in Bielefeld & OWL. 24/7 automatisch Kunden gewinnen – Einrichtung in 48h.",
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    siteName: "Teutopilot",
    locale: "de_DE",
    type: "website",
    title: "KI-Chatbot & WhatsApp-Automatisierung Bielefeld | Teutopilot",
    description:
      "KI-Chatbots und WhatsApp-Marketing für Fahrschulen, Handwerker und lokale Unternehmen in Bielefeld & OWL. 24/7 automatisch Kunden gewinnen.",
  },
};

const WHATSAPP_URL = "https://wa.me/4917687910568";

const WhatsAppIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const stats = [
  { value: "24/7", label: "Automatisch erreichbar" },
  { value: ">90%", label: "WhatsApp-Öffnungsrate (Branchenwert)" },
  { value: "48h", label: "Bis zur Einsatzbereitschaft" },
  { value: "DSGVO", label: "Konform eingerichtet" },
];

const painPoints = [
  {
    icon: "📞",
    title: "Das Telefon klingelt ständig",
    desc: "Immer dieselben Fragen: Preise, Öffnungszeiten, Termine. Und jedes Gespräch reißt Sie aus der Arbeit.",
  },
  {
    icon: "🌙",
    title: "Anfragen kommen nach Feierabend",
    desc: "Über die Hälfte aller Anfragen kommt abends oder am Wochenende. Wer nicht antwortet, verliert den Kunden an die Konkurrenz.",
  },
  {
    icon: "⏳",
    title: "Keine Zeit für Marketing",
    desc: "Website veraltet, Google-Eintrag unvollständig, Nachrichten unbeantwortet – im Tagesgeschäft bleibt keine Zeit dafür.",
  },
];

const valueProps = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Persönlich vor Ort in OWL",
    desc: "Als lokales Unternehmen aus Bielefeld kennen wir Ihre Region und sind direkt für Sie erreichbar – kein anonymes Ticket-System, kein Callcenter.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Einsatzbereit in 48 Stunden",
    desc: "Kein monatelanger Rollout. Wir richten Ihren Chatbot ein, trainieren ihn auf Ihr Unternehmen und schalten ihn live – in der Regel innerhalb von 48 Stunden.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "DSGVO-konform & sicher",
    desc: "Alle Lösungen laufen über die offizielle WhatsApp Business API und sind vollständig DSGVO-konform. Ihre Kundendaten bleiben in sicheren Händen.",
  },
];

const steps = [
  {
    num: "1",
    title: "Kostenloses Gespräch",
    desc: "In 15 Minuten klären wir, wo Ihnen heute Anfragen verloren gehen und was ein Chatbot für Sie übernehmen kann. Unverbindlich und ohne Fachchinesisch.",
  },
  {
    num: "2",
    title: "Einrichtung in 48h",
    desc: "Wir bauen Ihren Chatbot, trainieren ihn auf Ihre Preise, Leistungen und häufigsten Fragen und verbinden ihn mit Website und WhatsApp.",
  },
  {
    num: "3",
    title: "Kunden gewinnen im Schlaf",
    desc: "Ihr Bot beantwortet Anfragen, qualifiziert Interessenten und bucht Termine – rund um die Uhr. Sie bekommen fertige Leads statt verpasster Anrufe.",
  },
];

const industries = [
  {
    icon: "🚗",
    name: "Fahrschulen",
    desc: "Anmeldungen, Preisfragen und Theorie-Termine automatisch beantworten – auch wenn Sie gerade in der Fahrstunde sitzen.",
  },
  {
    icon: "🔧",
    name: "Handwerker",
    desc: "Anfragen vorqualifizieren, Fotos vom Schaden direkt per WhatsApp empfangen und Besichtigungstermine buchen lassen.",
  },
  {
    icon: "🍝",
    name: "Gastronomie",
    desc: "Reservierungen, Öffnungszeiten und Speisekarte – Ihr Bot antwortet sofort, während Ihr Team sich um die Gäste kümmert.",
  },
  {
    icon: "💎",
    name: "Einzelhandel",
    desc: "Produktberatung, Verfügbarkeit und Terminvereinbarung automatisieren – wie bei unseren Juwelier-Kunden in Bielefeld.",
  },
  {
    icon: "💇",
    name: "Beauty & Friseure",
    desc: "Terminbuchung und -erinnerung per WhatsApp: weniger No-Shows, volle Auslastung, kein Telefon-Pingpong.",
  },
  {
    icon: "🏢",
    name: "Berater & Dienstleister",
    desc: "Erstgespräche automatisch qualifizieren und terminieren – Ihr Kalender füllt sich mit passenden Anfragen statt Zeitfressern.",
  },
];

const projects = [
  {
    src: "/akanjuwelier.jpg",
    name: "Akan Juwelier",
    category: "Einzelhandel",
    result: "Moderne Website mit automatischer Anfragebeantwortung via WhatsApp",
  },
  {
    src: "/kenjujuwelier.jpg",
    name: "Kenju Juwelier",
    category: "Juwelier",
    result: "Moderne Website mit Terminbuchung & Produktberatung",
  },
  {
    src: "/lokispasta.jpg",
    name: "Loki's Pasta",
    category: "Gastronomie",
    example: true,
    result: "Beispielprojekt: Moderne Website für Gastronomie mit Reservierungsfunktion",
  },
  {
    src: "/luzdeluna.jpg",
    name: "Luz de Luna",
    category: "Dienstleistung",
    result: "Moderne Website mit integriertem Chatbot",
  },
];

const services = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "Professionelle Website",
    desc: "SEO-optimiert, schnell & mobil. Gefunden werden bei Google – individuell für Ihr Unternehmen gestaltet.",
    badge: "Paket 1",
    highlight: false,
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    title: "KI-Chatbot",
    desc: "24/7 automatisch Kundenanfragen beantworten, Leads qualifizieren und Termine buchen – auf Website & WhatsApp.",
    badge: "Paket 2",
    highlight: false,
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Komplett-Paket",
    desc: "Website + KI-Chatbot + WhatsApp-Marketing – alles aus einer Hand. Das beste Preis-Leistungs-Verhältnis.",
    badge: "Empfohlen ⭐",
    highlight: true,
  },
];

const faqs = [
  {
    q: "Was kostet ein KI-Chatbot?",
    a: "Das hängt vom Umfang ab: reiner Website-Chatbot, WhatsApp-Anbindung oder Komplett-Paket mit Website. Im kostenlosen Erstgespräch bekommen Sie ein transparentes Festpreis-Angebot – ohne versteckte Kosten und ohne lange Vertragsbindung.",
  },
  {
    q: "Wie schnell ist der Chatbot einsatzbereit?",
    a: "In der Regel innerhalb von 48 Stunden. Wir trainieren den Bot auf Ihre Preise, Leistungen und häufigsten Kundenfragen und verbinden ihn mit Ihrer Website und WhatsApp. Sie müssen dafür nichts Technisches tun.",
  },
  {
    q: "Ist das Ganze DSGVO-konform?",
    a: "Ja. Wir nutzen die offizielle WhatsApp Business API und richten alles DSGVO-konform ein – inklusive Datenschutzhinweisen und Einwilligungen. Ihre Kundendaten werden nicht für fremde Zwecke verwendet.",
  },
  {
    q: "Was passiert, wenn der Bot eine Frage nicht beantworten kann?",
    a: "Dann übergibt er das Gespräch nahtlos an Sie oder Ihr Team weiter – inklusive des bisherigen Verlaufs. Kein Kunde bleibt mit seiner Frage allein, und Sie steigen nur dort ein, wo es sich wirklich lohnt.",
  },
  {
    q: "Brauche ich technische Vorkenntnisse?",
    a: "Nein. Wir übernehmen die komplette Einrichtung, das Training und die Wartung. Sie bekommen eine kurze Einweisung und können sofort loslegen – Änderungen übernehmen wir für Sie.",
  },
  {
    q: "Funktioniert das auch für mein Unternehmen?",
    a: "Sehr wahrscheinlich ja. Überall dort, wo Kunden Fragen stellen, Termine buchen oder Angebote anfragen, spart ein Chatbot Zeit und gewinnt Anfragen – von der Fahrschule über Handwerk und Gastronomie bis zum Einzelhandel. Im Erstgespräch prüfen wir das ehrlich und kostenlos.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* ── Hero ── */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#1e3a8a_0%,_transparent_65%)]" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-900/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />

        <div className="relative max-w-6xl mx-auto px-6 py-24 lg:py-32 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-700/30 text-blue-300 text-xs font-semibold px-4 py-1.5 rounded-full mb-6 border border-blue-700/40 animate-fade-up">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              Bielefeld & OWL · KI-Automatisierung · WhatsApp
            </div>
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-extrabold leading-tight mb-5 animate-fade-up-delay-1">
              Nie wieder Kunden verlieren,{" "}
              <span className="text-blue-400">weil niemand ans Telefon geht</span>
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-lg animate-fade-up-delay-2">
              Ihr KI-Chatbot beantwortet Anfragen, bucht Termine und gewinnt neue
              Kunden – auf Website & WhatsApp, rund um die Uhr. Für Fahrschulen,
              Handwerker und lokale Unternehmen in{" "}
              <strong className="text-white">Bielefeld & OWL</strong>.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-up-delay-3">
              <Link
                href="/contact"
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-xl transition-all duration-200 shadow-lg shadow-blue-900/50 hover:shadow-blue-700/40 hover:-translate-y-0.5"
              >
                Kostenloses Potenzial-Gespräch
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold px-8 py-4 rounded-xl transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-green-900/40"
              >
                <WhatsAppIcon />
                Per WhatsApp schreiben
              </a>
            </div>
            <p className="text-slate-400 text-xs mt-5 animate-fade-up-delay-3">
              ✓ Kostenlos & unverbindlich &nbsp;·&nbsp; ✓ Persönlicher Ansprechpartner in OWL &nbsp;·&nbsp; ✓ DSGVO-konform
            </p>
          </div>

          {/* Hero visual: WhatsApp chat demo */}
          <div className="flex justify-center animate-fade-up-delay-2 mt-4 lg:mt-0">
            <div className="relative w-full max-w-sm">
              <div className="rounded-3xl overflow-hidden shadow-2xl shadow-blue-950/60 border border-slate-700/60 bg-[#0b141a]">
                {/* Chat header */}
                <div className="flex items-center gap-3 bg-[#1f2c34] px-4 py-3">
                  <Image
                    src="/pilo-avatar.png"
                    alt="Pilo – KI-Assistent von Teutopilot"
                    width={38}
                    height={38}
                    className="rounded-full"
                    priority
                  />
                  <div>
                    <p className="text-white text-sm font-semibold leading-tight">Ihr Unternehmen</p>
                    <p className="text-[#25D366] text-xs">● online – antwortet sofort</p>
                  </div>
                  <span className="ml-auto text-slate-400 text-xs">23:47 Uhr</span>
                </div>
                {/* Messages */}
                <div className="px-4 py-5 space-y-3 bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2240%22 height=%2240%22><circle cx=%222%22 cy=%222%22 r=%221%22 fill=%22%231f2c34%22/></svg>')]">
                  <div className="max-w-[85%] bg-[#1f2c34] text-slate-100 text-sm rounded-xl rounded-tl-sm px-3.5 py-2.5 animate-chat-1">
                    Guten Abend! Was kostet bei Ihnen die Anmeldung für Klasse B? 🚗
                    <span className="block text-right text-[10px] text-slate-500 mt-1">23:47</span>
                  </div>
                  <div className="max-w-[85%] ml-auto bg-[#005c4b] text-slate-100 text-sm rounded-xl rounded-tr-sm px-3.5 py-2.5 animate-chat-2">
                    Guten Abend! 👋 Die Anmeldung für Klasse B kostet 449 €. Möchten Sie direkt einen Termin für ein Beratungsgespräch?
                    <span className="block text-right text-[10px] text-emerald-200/60 mt-1">23:47 ✓✓</span>
                  </div>
                  <div className="max-w-[85%] bg-[#1f2c34] text-slate-100 text-sm rounded-xl rounded-tl-sm px-3.5 py-2.5 animate-chat-3">
                    Ja gerne, Donnerstag Nachmittag?
                    <span className="block text-right text-[10px] text-slate-500 mt-1">23:48</span>
                  </div>
                  <div className="max-w-[85%] ml-auto bg-[#005c4b] text-slate-100 text-sm rounded-xl rounded-tr-sm px-3.5 py-2.5 animate-chat-4">
                    Perfekt! ✅ Donnerstag, 16:00 Uhr ist reserviert. Sie erhalten gleich eine Bestätigung.
                    <span className="block text-right text-[10px] text-emerald-200/60 mt-1">23:48 ✓✓</span>
                  </div>
                </div>
              </div>
              {/* Floating badges */}
              <div className="absolute -bottom-5 -right-2 sm:-right-6 bg-slate-800 rounded-2xl px-5 py-3 border border-slate-700 shadow-xl animate-fade-up-delay-4">
                <p className="text-green-400 font-bold text-base leading-tight">Termin gebucht ✓</p>
                <p className="text-slate-400 text-xs">Um 23:48 Uhr – vollautomatisch</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="bg-blue-700 py-6 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-white font-extrabold text-2xl md:text-3xl">{value}</p>
              <p className="text-blue-200 text-xs mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Problem ── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-blue-700 font-semibold text-sm uppercase tracking-widest mb-3">Kommt Ihnen das bekannt vor?</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
              Jede unbeantwortete Anfrage ist ein verlorener Kunde
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {painPoints.map(({ icon, title, desc }) => (
              <div key={title} className="bg-slate-50 border border-slate-100 rounded-2xl p-7">
                <span className="text-3xl" aria-hidden="true">{icon}</span>
                <h3 className="text-base font-bold text-slate-900 mt-4 mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 bg-blue-50 border border-blue-100 rounded-2xl p-8 text-center">
            <p className="text-slate-700 text-lg leading-relaxed max-w-2xl mx-auto">
              <strong className="text-blue-800">Die Lösung:</strong> Ein KI-Chatbot, der Ihre
              Kunden sofort bedient – freundlich, kompetent und in Ihrem Namen.
              Sie kümmern sich um Ihr Geschäft, der Bot um die Anfragen.
            </p>
          </div>
        </div>
      </section>

      {/* ── So funktioniert's ── */}
      <section className="py-20 px-6 bg-slate-50 border-y border-slate-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-blue-700 font-semibold text-sm uppercase tracking-widest mb-3">So einfach geht&apos;s</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
              In 3 Schritten zum digitalen Mitarbeiter
            </h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">
              Kein Technik-Stress, kein monatelanges Projekt. Wir übernehmen alles.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 relative">
            {steps.map(({ num, title, desc }, i) => (
              <div key={num} className="relative bg-white border border-slate-100 rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <span className="w-11 h-11 rounded-xl bg-blue-700 text-white font-extrabold text-lg flex items-center justify-center shadow-md shadow-blue-200">
                    {num}
                  </span>
                  {i < steps.length - 1 && (
                    <svg className="hidden md:block absolute top-10 -right-4 w-8 h-8 text-blue-200 z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                    </svg>
                  )}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/contact"
              className="inline-block bg-blue-700 hover:bg-blue-600 text-white font-semibold px-8 py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-blue-200 hover:-translate-y-0.5"
            >
              Schritt 1 starten – kostenlos
            </Link>
          </div>
        </div>
      </section>

      {/* ── Branchen ── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-blue-700 font-semibold text-sm uppercase tracking-widest mb-3">Für wen?</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
              Gemacht für lokale Unternehmen wie Ihres
            </h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">
              Überall, wo Kunden Fragen stellen und Termine brauchen, arbeitet Ihr Chatbot – hier besonders stark:
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map(({ icon, name, desc }) => (
              <div
                key={name}
                className="group bg-slate-50 border border-slate-100 rounded-2xl p-7 hover:bg-white hover:shadow-xl hover:border-blue-100 hover:-translate-y-1 transition-all duration-300"
              >
                <span className="text-3xl" aria-hidden="true">{icon}</span>
                <h3 className="text-base font-bold text-slate-900 mt-4 mb-2">{name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Nutzenversprechen ── */}
      <section className="py-20 px-6 bg-slate-50 border-y border-slate-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-blue-700 font-semibold text-sm uppercase tracking-widest mb-3">Warum Teutopilot?</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Ihr lokaler Partner für KI-Automatisierung</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {valueProps.map(({ icon, title, desc }) => (
              <div key={title} className="flex flex-col items-center text-center px-4">
                <div className="w-12 h-12 bg-blue-100 text-blue-700 rounded-2xl flex items-center justify-center mb-4">
                  {icon}
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Referenzen / Social Proof ── */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-blue-700 font-semibold text-sm uppercase tracking-widest mb-3">Referenzen</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Unsere Projekte in Bielefeld &amp; OWL</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">
              Moderne Websites und Automatisierung für lokale Unternehmen – echte Kundenprojekte und Beispielprojekte.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {projects.map(({ src, name, category, result, example }) => (
              <div
                key={name}
                className="group bg-white border border-slate-100 rounded-2xl overflow-hidden hover:shadow-xl hover:border-blue-100 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative h-48 bg-slate-100 overflow-hidden">
                  <Image
                    src={src}
                    alt={`${name} – Referenz Teutopilot`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <span className="absolute top-3 left-3 bg-blue-700 text-white text-[10px] font-bold px-2 py-1 rounded-full">
                    {category}
                  </span>
                  {example && (
                    <span className="absolute top-3 right-3 bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-1 rounded-full">
                      Beispielprojekt
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-slate-900 text-base mb-1">{name}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed">{result}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-slate-500 text-sm mt-8">
            Weitere Referenzen & Details im persönlichen Gespräch.
          </p>
        </div>
      </section>

      {/* ── Leistungen Teaser ── */}
      <section className="py-24 px-6 bg-slate-50 border-t border-slate-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-blue-700 font-semibold text-sm uppercase tracking-widest mb-3">Was wir tun</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Unsere Kernleistungen</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">
              Drei fokussierte Lösungen, die Ihr Unternehmen automatisch wachsen lassen.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map(({ icon, title, desc, badge, highlight }) => (
              <div
                key={title}
                className={`group bg-white rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col ${
                  highlight
                    ? "border-2 border-blue-500 shadow-lg shadow-blue-100 relative"
                    : "border border-slate-100 hover:border-blue-100"
                }`}
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="w-12 h-12 bg-blue-50 group-hover:bg-blue-700 rounded-xl flex items-center justify-center transition-colors duration-300 text-blue-700 group-hover:text-white">
                    {icon}
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                      highlight
                        ? "text-white bg-blue-700 border border-blue-700"
                        : "text-blue-700 bg-blue-50 border border-blue-200"
                    }`}
                  >
                    {badge}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed flex-1">{desc}</p>
                <div className="mt-5 pt-5 border-t border-slate-100">
                  <Link href="/services" className="inline-block py-2 text-blue-700 text-sm font-semibold hover:text-blue-900 transition-colors">
                    Details & Angebot →
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-blue-700 font-semibold hover:text-blue-900 transition-colors"
            >
              Alle Leistungen & Pakete ansehen
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-blue-700 font-semibold text-sm uppercase tracking-widest mb-3">Häufige Fragen</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
              Alles, was Sie wissen müssen
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map(({ q, a }) => (
              <details
                key={q}
                className="group bg-slate-50 border border-slate-100 rounded-2xl open:bg-white open:shadow-md open:border-blue-100 transition-all duration-200"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-6 py-5 font-semibold text-slate-900 text-sm md:text-base [&::-webkit-details-marker]:hidden">
                  {q}
                  <svg
                    className="w-5 h-5 text-blue-700 shrink-0 transition-transform duration-200 group-open:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="px-6 pb-5 text-slate-500 text-sm leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
          <p className="text-center text-slate-500 text-sm mt-8">
            Ihre Frage ist nicht dabei?{" "}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-blue-700 font-semibold hover:text-blue-900">
              Schreiben Sie uns auf WhatsApp
            </a>{" "}
            – wir antworten persönlich.
          </p>
        </div>
      </section>

      {/* ── Finale CTA ── */}
      <section className="py-24 px-6 bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-16 h-16 bg-[#25D366]/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <WhatsAppIcon className="w-8 h-8 text-[#25D366]" />
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Bereit, keine Anfrage mehr zu verpassen?
          </h2>
          <p className="text-slate-400 text-lg mb-10 max-w-lg mx-auto">
            In einem kostenlosen 15-Minuten-Gespräch zeigen wir Ihnen, wie viele
            Anfragen und wie viel Zeit ein KI-Chatbot für Ihr Unternehmen gewinnt.
            Unverbindlich, ehrlich, auf Deutsch.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-bold px-10 py-4 rounded-xl transition-all duration-200 shadow-lg shadow-blue-900/50 hover:-translate-y-0.5 text-lg"
            >
              Kostenloses Gespräch buchen
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold px-10 py-4 rounded-xl transition-all duration-200 shadow-lg shadow-green-900/30 hover:-translate-y-0.5 text-lg"
            >
              <WhatsAppIcon className="w-6 h-6" />
              Per WhatsApp anfragen
            </a>
          </div>
          <p className="text-slate-500 text-sm mt-6">
            hallo@teutopilot.de · Bielefeld & OWL · Antwort meist innerhalb weniger Minuten
          </p>
        </div>
      </section>
    </main>
  );
}
