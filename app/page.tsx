import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Icon, { type IconName } from "@/components/Icons";

export const metadata: Metadata = {
  title: "KI-Chatbot & WhatsApp-Automatisierung Bielefeld | Teutopilot",
  description:
    "KI-Chatbots und WhatsApp-Marketing für Fahrschulen, Handwerker und lokale Unternehmen in Bielefeld & OWL. Anfragen beantworten, Interessenten qualifizieren, Termine buchen – auf Website und WhatsApp.",
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    siteName: "Teutopilot",
    locale: "de_DE",
    type: "website",
    title: "KI-Chatbot & WhatsApp-Automatisierung Bielefeld | Teutopilot",
    description:
      "KI-Chatbots und WhatsApp-Marketing für Fahrschulen, Handwerker und lokale Unternehmen in Bielefeld & OWL. Anfragen beantworten und Termine buchen – auf Website und WhatsApp.",
  },
};

const WHATSAPP_URL = "https://wa.me/4917687910568";

const WhatsAppIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const stats = [
  { value: "24/7", label: "Anfragen beantworten" },
  { value: ">90%", label: "WhatsApp-Öffnungsrate (Branchenwert)" },
  { value: "Wenige Tage", label: "Bis zum Start" },
  { value: "DSGVO", label: "konform eingerichtet" },
];

const painPoints = [
  {
    icon: "phone" as IconName,
    title: "Das Telefon klingelt ständig",
    desc: "Immer dieselben Fragen: Preise, Öffnungszeiten, Termine. Und jedes Gespräch reißt Sie aus der Arbeit.",
  },
  {
    icon: "moon" as IconName,
    title: "Anfragen kommen nach Feierabend",
    desc: "Viele Anfragen kommen abends oder am Wochenende. Wer dann nicht antwortet, verliert Interessenten oft an die Konkurrenz.",
  },
  {
    icon: "clock" as IconName,
    title: "Keine Zeit für Marketing",
    desc: "Website veraltet, Google-Eintrag unvollständig, Nachrichten unbeantwortet – im Tagesgeschäft bleibt keine Zeit dafür.",
  },
];

const steps = [
  {
    num: "1",
    title: "Kostenloses Gespräch",
    desc: "In 15 Minuten klären wir, wo Ihnen heute Zeit und Anfragen verloren gehen und was wir Ihnen abnehmen können. Unverbindlich und ohne Fachchinesisch.",
  },
  {
    num: "2",
    title: "Einrichtung in wenigen Tagen",
    desc: "Wir richten Ihren digitalen Assistenten mit Ihren Preisen, Leistungen und häufigsten Fragen ein und verbinden ihn mit Website und WhatsApp.",
  },
  {
    num: "3",
    title: "Mehr Zeit für Ihr Geschäft",
    desc: "Der Assistent beantwortet Standardfragen und sammelt Anfragen für Sie. Bei allem Weiteren melden Sie sich selbst – geordnet statt verpasster Anrufe.",
  },
];

const industries = [
  {
    icon: "car" as IconName,
    name: "Fahrschulen",
    slug: "fahrschulen",
    desc: "Anmeldungen, Preisfragen und Theorie-Termine automatisch beantworten – auch wenn Sie gerade in der Fahrstunde sitzen.",
  },
  {
    icon: "wrench" as IconName,
    name: "Handwerker",
    slug: "handwerker",
    desc: "Anfragen vorqualifizieren, Fotos vom Schaden direkt per WhatsApp empfangen und Besichtigungstermine buchen lassen.",
  },
  {
    icon: "utensils" as IconName,
    name: "Gastronomie",
    slug: "gastronomie",
    desc: "Reservierungen, Öffnungszeiten und Speisekarte – Ihr Bot antwortet sofort, während Ihr Team sich um die Gäste kümmert.",
  },
  {
    icon: "bag" as IconName,
    name: "Einzelhandel",
    slug: "einzelhandel",
    desc: "Produktberatung, Verfügbarkeit und Terminvereinbarung automatisieren – wie bei unseren Juwelier-Kunden in Bielefeld.",
  },
  {
    icon: "scissors" as IconName,
    name: "Beauty & Friseure",
    slug: "friseure",
    desc: "Terminbuchung und -erinnerung per WhatsApp – weniger Telefon-Pingpong im Salonalltag.",
  },
  {
    icon: "briefcase" as IconName,
    name: "Berater & Dienstleister",
    slug: "berater-dienstleister",
    desc: "Erstgespräche vorqualifizieren und terminieren – Ihr Kalender bekommt passende Anfragen statt Zeitfresser.",
  },
];

const projects: {
  src: string;
  name: string;
  category: string;
  kind: "client" | "example";
  tags: string[];
  benefit: string;
  url?: string;
}[] = [
  {
    src: "/akanjuwelier.jpg",
    name: "Akan Juwelier",
    category: "Juwelier",
    url: "https://akanjuwelier.com/",
    kind: "client",
    tags: ["Website"],
    benefit: "Moderne, schnelle Website für den Juwelier – mobil optimiert und klar aufgebaut.",
  },
  {
    src: "/kenjujuwelier.jpg",
    name: "Kenju Juwelier",
    url: "https://kenju.de/",
    category: "Juwelier",
    kind: "client",
    tags: ["Website", "Terminformular"],
    benefit: "Website mit Terminformular – Kunden können online einen Beratungstermin anfragen.",
  },
  {
    src: "/luzdeluna.jpg",
    name: "Luz de Luna",
    category: "Gastronomie",
    url: "https://www.luz-de-luna.info/",
    kind: "client",
    tags: ["Website"],
    benefit: "Professionelle Website für das Restaurant – Speisekarte und Reservierung übersichtlich und ansprechend.",
  },
  {
    src: "/lokispasta.jpg",
    name: "Loki's Pasta",
    category: "Gastronomie",
    kind: "example",
    tags: ["Website", "Reservierung"],
    benefit: "Konzept: Gäste reservieren direkt über die Website – ein Beispiel dafür, wie es für die Gastronomie aussehen kann.",
  },
];

// Echte Kundenstimmen hier eintragen – der Abschnitt erscheint automatisch, sobald Einträge vorhanden sind.
// Beispiel: { quote: "…", name: "Vor- und Nachname", role: "Funktion, Unternehmen" }
const testimonials: { quote: string; name: string; role: string }[] = [
  {
    quote: "Die Website war in kürzester Zeit fertig, und das Ergebnis sieht richtig gut aus.",
    name: "Akan Juwelier",
    role: "",
  },
  {
    quote: "Das Terminformular funktioniert super – unsere Kunden fragen ihre Termine jetzt ganz einfach online an.",
    name: "Kenju Juwelier",
    role: "",
  },
  {
    quote: "Die Zusammenarbeit war angenehm, der Gründer ist freundlich und hat sich auf unsere Wünsche eingestellt.",
    name: "Luz de Luna",
    role: "",
  },
];

// Foto für den Ansprechpartner-Bereich: Datei in /public ablegen und hier den Pfad eintragen (z. B. "/gharbi.jpg").
const CONTACT_PHOTO: string | null = "/gharbi.jpg";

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
    title: "Digitaler Assistent (Chatbot)",
    desc: "Beantwortet häufige Kundenfragen rund um die Uhr, sammelt Anfragen und nimmt Termine entgegen – auf Website & WhatsApp. Sie übernehmen jederzeit selbst.",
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
    desc: "Website + digitaler Assistent + WhatsApp – alles aus einer Hand, damit Sie Zeit sparen und keine Anfrage verpassen.",
    badge: "Empfohlen",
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
    a: "In der Regel innerhalb weniger Tage – das hängt auch davon ab, wie schnell Inhalte und Zugänge bereitstehen. Wir trainieren den Bot auf Ihre Preise, Leistungen und häufigsten Kundenfragen und verbinden ihn mit Ihrer Website und WhatsApp. Sie müssen dafür nichts Technisches tun.",
  },
  {
    q: "Wie sieht es mit dem Datenschutz aus?",
    a: "Wir richten alles DSGVO-konform ein – inklusive Datenschutzhinweisen und Einwilligungen – und nutzen für WhatsApp die offizielle Business API. Auf Wunsch stellen wir einen Auftragsverarbeitungsvertrag (AVV) bereit. Ihre Kundendaten werden nicht für fremde Zwecke verwendet.",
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

        <div className="relative max-w-6xl mx-auto px-6 py-20 lg:py-28 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-700/30 text-blue-300 text-xs font-semibold px-4 py-1.5 rounded-full mb-6 border border-blue-700/40 animate-fade-up">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              Bielefeld & OWL · Websites · Digitale Assistenten · WhatsApp
            </div>
            <h1 className="text-4xl sm:text-[2.6rem] lg:text-5xl xl:text-[3.25rem] font-extrabold leading-[1.12] tracking-tight mb-6 animate-fade-up-delay-1">
              Kundenanfragen sofort beantworten –{" "}
              <span className="text-blue-400">auch nach Feierabend</span>
            </h1>
            <p className="text-slate-300 text-lg leading-8 mb-9 max-w-xl animate-fade-up-delay-2">
              Wir nehmen Ihnen die immer gleichen Fragen ab: Ein digitaler Assistent
              beantwortet Preise, Zeiten und Termine – auf Ihrer Website und per WhatsApp.
              Sie behalten die Kontrolle und übernehmen jederzeit selbst. Für
              Betriebe in <strong className="text-white">Bielefeld & OWL</strong>.
            </p>
            <div className="flex flex-wrap gap-3 sm:gap-4 animate-fade-up-delay-3">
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
            <p className="text-slate-400 text-sm mt-6 leading-relaxed animate-fade-up-delay-3">
              ✓ Kostenlos & unverbindlich &nbsp;·&nbsp; ✓ Persönlicher Ansprechpartner &nbsp;·&nbsp; ✓ DSGVO-konform eingerichtet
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
                  <span className="ml-auto text-slate-400 text-xs">Beispiel-Dialog</span>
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
                <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center"><Icon name={icon} className="w-5 h-5" /></div>
                <h3 className="text-base font-bold text-slate-900 mt-4 mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 bg-blue-50 border border-blue-100 rounded-2xl p-8 text-center">
            <p className="text-slate-700 text-lg leading-relaxed max-w-2xl mx-auto">
              <strong className="text-blue-800">Die Lösung:</strong> Ein digitaler Assistent, der die
              Standardfragen Ihrer Kunden sofort beantwortet – freundlich und in Ihrem Namen.
              Sie sparen Zeit, behalten die Kontrolle und kümmern sich um das, was wirklich Ihre Arbeit ist.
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
              Überall, wo Kunden Fragen stellen und Termine brauchen, sparen wir Ihnen Zeit – hier besonders:
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map(({ icon, name, desc, slug }) => (
              <Link
                key={name}
                href={`/branchen/${slug}`}
                className="group block bg-slate-50 border border-slate-100 rounded-2xl p-7 hover:bg-white hover:shadow-xl hover:border-blue-100 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-blue-50 group-hover:bg-blue-700 text-blue-700 group-hover:text-white flex items-center justify-center transition-colors duration-300"><Icon name={icon} className="w-5 h-5" /></div>
                <h3 className="text-base font-bold text-slate-900 mt-4 mb-2">{name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
                <p className="text-blue-700 text-sm font-semibold mt-4">Mehr erfahren →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Ansprechpartner / Vertrauen ── */}
      <section className="py-20 px-6 bg-slate-50 border-y border-slate-100">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-5 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-2">
            <div className="bg-white border border-slate-100 rounded-2xl p-8 text-center shadow-sm">
              {CONTACT_PHOTO ? (
                <Image
                  src={CONTACT_PHOTO}
                  alt="Gharbi Mshko, Inhaber von Teutopilot"
                  width={480}
                  height={600}
                  className="w-full max-w-[260px] aspect-[4/5] rounded-2xl object-cover object-top mx-auto mb-5"
                />
              ) : (
                <div
                  className="w-28 h-28 rounded-full bg-blue-700 text-white text-3xl font-extrabold flex items-center justify-center mx-auto mb-5"
                  aria-hidden="true"
                >
                  GM
                </div>
              )}
              <p className="text-lg font-bold text-slate-900">Gharbi Mshko</p>
              <p className="text-slate-500 text-sm mb-6">Inhaber · Teutopilot, Bielefeld</p>
              <div className="flex flex-col gap-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold text-sm px-5 py-3 rounded-xl transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  Direkt per WhatsApp
                </a>
                <a
                  href="mailto:hallo@teutopilot.de"
                  className="flex items-center justify-center gap-2 bg-white border border-slate-200 hover:border-blue-300 text-slate-700 font-semibold text-sm px-5 py-3 rounded-xl transition-colors"
                >
                  <Icon name="mail" className="w-4 h-4" />
                  hallo@teutopilot.de
                </a>
              </div>
            </div>
          </div>
          <div className="lg:col-span-3">
            <p className="text-blue-700 font-semibold text-sm uppercase tracking-widest mb-3">Persönlich statt anonym</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-5">
              Sie sprechen direkt mit dem, der Ihre Lösung baut
            </h2>
            <p className="text-slate-600 leading-relaxed mb-7">
              Teutopilot ist ein lokales Unternehmen aus Bielefeld. Vom ersten Gespräch bis zur
              laufenden Betreuung haben Sie einen festen Ansprechpartner, der Ihre Region und Ihre
              Branche kennt.
            </p>
            <Link href="/ueber-mich" className="inline-block mb-7 -mt-3 text-blue-700 font-semibold text-sm hover:underline">
              Mehr über mich →
            </Link>
            <ul className="space-y-5">
              {[
                { icon: "chat" as IconName, title: "Direkter Draht", desc: "Antworten per WhatsApp oder E-Mail – ohne Ticket-System und ohne Warteschleife." },
                { icon: "mapPin" as IconName, title: "Vor Ort in OWL", desc: "Auf Wunsch persönliche Termine in Bielefeld und Umgebung." },
                { icon: "shield" as IconName, title: "Datenschutz von Anfang an", desc: "DSGVO-konform eingerichtet, mit Datenschutzhinweisen und auf Wunsch AVV." },
              ].map(({ icon, title, desc }) => (
                <li key={title} className="flex gap-4">
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                    <Icon name={icon} className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">{title}</p>
                    <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
                  </div>
                </li>
              ))}
            </ul>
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
              Echte Kundenprojekte und Beispielprojekte – klar gekennzeichnet.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map(({ src, name, category, kind, tags, benefit, url }) => (
              <article
                key={name}
                className="group relative bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl hover:border-blue-100 transition-all duration-300 flex flex-col"
              >
                <div className="relative h-56 bg-slate-100 overflow-hidden">
                  <Image
                    src={src}
                    alt={`Startseite der Website von ${name}`}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                        kind === "client"
                          ? "bg-blue-50 text-blue-700 border border-blue-200"
                          : "bg-amber-50 text-amber-800 border border-amber-200"
                      }`}
                    >
                      {kind === "client" ? "Kundenprojekt" : "Beispielprojekt"}
                    </span>
                    <span className="text-xs text-slate-500">{category}</span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2">
                    {url ? (
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener"
                        className="after:absolute after:inset-0 hover:text-blue-700"
                        aria-label={`${name} – Website öffnen (neuer Tab)`}
                      >
                        {name} <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      name
                    )}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-1">{benefit}</p>
                  <ul className="flex flex-wrap gap-2" aria-label="Umgesetzte Lösung">
                    {tags.map((t) => (
                      <li key={t} className="text-xs font-medium text-slate-600 bg-slate-100 rounded-md px-2 py-1">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          {testimonials.length > 0 && (
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              {testimonials.map(({ quote, name, role }) => (
                <figure key={name} className="bg-slate-50 border border-slate-100 rounded-2xl p-7">
                  <blockquote className="text-slate-700 leading-relaxed mb-4">„{quote}“</blockquote>
                  <figcaption className="text-sm">
                    <span className="font-semibold text-slate-900">{name}</span>
                    {role && <span className="text-slate-500"> · {role}</span>}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Leistungen Teaser ── */}
      <section className="py-24 px-6 bg-slate-50 border-t border-slate-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-blue-700 font-semibold text-sm uppercase tracking-widest mb-3">Was wir tun</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Unsere Kernleistungen</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">
              Drei Bausteine – einzeln oder kombiniert.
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
            In einem kostenlosen 15-Minuten-Gespräch klären wir, wo Ihnen heute
            Zeit und Anfragen verloren gehen und was wir Ihnen abnehmen können.
            Unverbindlich und ehrlich.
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
            hallo@teutopilot.de · Bielefeld & OWL · Antwort in der Regel innerhalb von 24 Stunden
          </p>
        </div>
      </section>
    </main>
  );
}
