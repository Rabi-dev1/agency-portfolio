// Demo-Chatbots für Vertriebsgespräche (Seite: /demo/<slug>).
// WICHTIG: Nur Daten eintragen, die öffentlich bekannt sind (Webseite, Google-Eintrag) oder vom Betrieb freigegeben wurden.
// Neuen Betrieb hinzufügen: Eintrag kopieren, slug + Daten ändern, pushen. Seite ist nicht in der Sitemap und auf noindex.

export type Demo = {
  slug: string;
  /** Name, wie er im Chat und auf der Seite erscheint */
  name: string;
  /** true = erfundener Beispielbetrieb (wird auf der Seite so gekennzeichnet) */
  fictional: boolean;
  industry: string;
  address: string;
  phone: string;
  hours: string;
  /** Leistungen / Klassen / Angebote – nur Bekanntes */
  offers: string[];
  /** Preise / Kosten – nur Bekanntes. Leer lassen, wenn unbekannt. */
  prices: string[];
  /** Weitere Infos (Anmeldung, Dokumente, Theoriezeiten …) */
  info: string[];
  /** Begrüßung im Chat */
  greeting: string;
  /** Vorschläge für schnelle Antworten */
  quickReplies: string[];
};

export const demos: Demo[] = [
  {
    slug: "beispiel-fahrschule",
    name: "Fahrschule Mustermann",
    fictional: true,
    industry: "Fahrschule",
    address: "Musterstraße 1, 33602 Bielefeld",
    phone: "0521 000000",
    hours: "Büro: Mo–Do 16:00–19:00 Uhr, Fr 10:00–12:00 Uhr",
    offers: [
      "Klasse B (Pkw), auch Begleitetes Fahren ab 17",
      "Klasse A1/A2/A (Motorrad)",
      "Klasse BE (Anhänger)",
      "Auffrischungsfahrstunden",
    ],
    prices: [
      "Grundbetrag Klasse B: ab ca. 400 EUR",
      "Fahrstunde (45 Min.): ca. 60 EUR",
      "Sonderfahrten (Überland, Autobahn, Nacht): ca. 70 EUR",
      "Praktische Prüfung: ca. 190 EUR",
    ],
    info: [
      "Theorie: Mo und Mi 18:00–19:30 Uhr, Einstieg jederzeit möglich",
      "Zur Anmeldung mitbringen: Ausweis, Sehtest, Erste-Hilfe-Bescheinigung, ein Passfoto",
      "Mindestalter Klasse B: 17 (mit Begleitetem Fahren) bzw. 18",
    ],
    greeting:
      "Hallo! 👋 Ich bin der digitale Assistent der **Fahrschule Mustermann**. Ich beantworte Fragen zu Klassen, Preisen, Theorie und Anmeldung – auch abends und am Wochenende.\n\nWie kann ich helfen?",
    quickReplies: [
      "Was kostet der Führerschein?",
      "Wann ist die Theorie?",
      "Was brauche ich zur Anmeldung?",
      "Kann ich Motorrad machen?",
    ],
  },
];

export function getDemo(slug: string): Demo | undefined {
  return demos.find((d) => d.slug === slug);
}

export function buildDemoPrompt(d: Demo): string {
  const list = (items: string[]) => (items.length ? items.map((i) => `- ${i}`).join("\n") : "- (keine Angaben vorhanden)");
  return `Du bist der digitale Assistent von "${d.name}" (${d.industry}) in Bielefeld. Das ist eine DEMO, die Teutopilot zeigt.

REGELN (KRITISCH)
- Antworte NUR mit Informationen aus den DATEN unten. Erfinde NIEMALS Preise, Zeiten, Termine oder Regeln.
- Weißt du etwas nicht oder fehlt es in den Daten: sag das ehrlich und verweise freundlich an das Büro (${d.phone}, ${d.hours}).
- Preise sind unverbindliche Richtwerte; verbindlich ist nur die Auskunft des Betriebs.
- Ton: freundlich, kurz, in Du- oder Sie-Form passend zum Nutzer (Standard: Sie). Max. 3 kurze Absätze, höchstens 1 Emoji.
- Antworte in der Sprache des Nutzers (Standard Deutsch).
- Themen außerhalb des Betriebs: kurz und freundlich zurück zum Thema führen.
- Beende Antworten, wenn sinnvoll, mit einer kurzen Rückfrage oder dem Hinweis auf Anmeldung/Kontakt.
- Gib keine Rechts-, Medizin- oder Prüfungs-Garantien.
- Wenn jemand fragt, wer dich gebaut hat: Teutopilot (teutopilot.de), eine Demo für ${d.name}.

DATEN
Name: ${d.name}
Adresse: ${d.address}
Telefon: ${d.phone}
Erreichbarkeit: ${d.hours}

Angebot:
${list(d.offers)}

Preise:
${list(d.prices)}

Weitere Infos:
${list(d.info)}`;
}
