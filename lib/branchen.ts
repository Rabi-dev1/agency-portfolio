import type { IconName } from "@/components/Icons";

export type Branche = {
  slug: string;
  name: string; // Anzeigename
  icon: IconName;
  keyword: string; // Suchbegriff-Basis, z. B. "Fahrschulen"
  title: string;
  description: string;
  h1: string;
  intro: string;
  questions: string[]; // typische Kundenfragen
  tasks: { title: string; desc: string }[];
  note?: string; // Hinweis zur Abgrenzung
  comparison?: { title: string; lead: string; rows: { aspect: string; assistant: string; phone: string }[] };
  faq: { q: string; a: string }[];
};

export const branchen: Branche[] = [
  {
    slug: "fahrschulen",
    name: "Fahrschulen",
    icon: "car",
    keyword: "Fahrschulen",
    title: "KI-Chatbot für Fahrschulen in Bielefeld & OWL",
    description:
      "Anmeldungen, Preisfragen und Theorie-Termine automatisch beantworten: KI-Chatbot und WhatsApp-Automatisierung für Fahrschulen in Bielefeld und Ostwestfalen-Lippe.",
    h1: "Weniger Telefon-Stress für Fahrschulen in Bielefeld & OWL",
    intro:
      "Während Sie in der Fahrstunde sitzen, fragen Interessenten nach Preisen, Klassen und Theorie-Terminen. Ein digitaler Assistent (Chatbot) beantwortet diese Standardfragen sofort – auf Ihrer Website und per WhatsApp – und leitet ernsthafte Anmeldungen strukturiert an Sie weiter.",
    questions: [
      "Was kostet der Führerschein Klasse B bei Ihnen?",
      "Wann startet der nächste Theoriekurs?",
      "Welche Unterlagen brauche ich zur Anmeldung?",
      "Kann ich auch mit 16 oder 17 anfangen (begleitetes Fahren)?",
      "Bieten Sie Auffrischungsstunden oder Automatik an?",
      "Wo finde ich Ihre Fahrschule und wann haben Sie geöffnet?",
    ],
    tasks: [
      { title: "Standardfragen beantworten", desc: "Preise, Klassen, Ablauf und Öffnungszeiten – so, wie Sie sie festlegen." },
      { title: "Anmeldungen vorbereiten", desc: "Name, Wunschklasse und Startzeitpunkt werden abgefragt und gebündelt an Sie übergeben." },
      { title: "Termine anbieten", desc: "Auf Wunsch mit Beratungs- oder Probetermin, damit weniger Rückruf-Pingpong entsteht." },
    ],
    comparison: {
      title: "Digitaler Assistent oder Telefon im Fahrschulbüro?",
      lead: "Der Assistent ersetzt nicht das persönliche Gespräch – er nimmt Ihnen die immer gleichen Standardfragen ab, damit Sie Zeit für Fahrschüler und Beratung haben.",
      rows: [
        { aspect: "Erreichbarkeit", assistant: "Rund um die Uhr, auch abends und am Wochenende", phone: "Nur zu den Bürozeiten" },
        { aspect: "Standardfragen (Preise, Klassen, Zeiten)", assistant: "Sofort und immer mit denselben, von Ihnen geprüften Angaben", phone: "Je nachdem, wer gerade Zeit hat" },
        { aspect: "Mehrere Anfragen gleichzeitig", assistant: "Ja", phone: "Eine nach der anderen" },
        { aspect: "Anmeldung vorbereiten", assistant: "Name, Wunschklasse und Startzeit werden gesammelt und an Sie übergeben", phone: "Wird im Gespräch notiert" },
        { aspect: "Persönliche Beratung und Sonderfälle", assistant: "Übergabe an Sie oder Ihr Team", phone: "Direkt im Gespräch – hier bleibt der Mensch unersetzlich" },
        { aspect: "Aufwand für Sie", assistant: "Einmalige Einrichtung, Angaben bei Änderungen pflegen", phone: "Tägliche Telefonzeit" },
      ],
    },
    faq: [
      {
        q: "Kann der Chatbot unsere aktuellen Preise nennen?",
        a: "Ja, aber nur das, was Sie vorgeben. Preise, Klassen und Aktionen pflegen wir gemeinsam mit Ihnen ein und passen sie bei Änderungen an.",
      },
      {
        q: "Was passiert bei Fragen, die der Bot nicht beantworten kann?",
        a: "Dann übergibt er die Anfrage mit dem bisherigen Verlauf an Sie oder Ihr Team, zum Beispiel per WhatsApp oder E-Mail.",
      },
      {
        q: "Brauchen wir dafür eine neue Website?",
        a: "Nicht zwingend. Der Chatbot lässt sich in vorhandene Websites einbinden und kann zusätzlich über WhatsApp erreichbar sein.",
      },
    ],
  },
  {
    slug: "handwerker",
    name: "Handwerker",
    icon: "wrench",
    keyword: "Handwerker",
    title: "KI-Chatbot für Handwerker in Bielefeld & OWL",
    description:
      "Anfragen vorqualifizieren, Fotos per WhatsApp empfangen und Besichtigungstermine buchen: KI-Chatbot für Handwerksbetriebe in Bielefeld und Ostwestfalen-Lippe.",
    h1: "Keine verpassten Anfragen mehr für Handwerker in Bielefeld & OWL",
    intro:
      "Auf der Baustelle gehen Sie nicht ans Telefon – und verlieren dadurch Anfragen. Ein digitaler Assistent (Chatbot) nimmt Anfragen rund um die Uhr entgegen, fragt das Wichtigste ab und schickt Ihnen eine geordnete Zusammenfassung statt vieler verpasster Anrufe.",
    questions: [
      "Können Sie sich meine Heizung / mein Bad / mein Dach ansehen?",
      "Wie schnell können Sie einen Termin anbieten?",
      "Arbeiten Sie auch in meiner Gegend?",
      "Kann ich Ihnen ein Foto vom Schaden schicken?",
      "Erstellen Sie ein unverbindliches Angebot?",
      "Wie erreiche ich Sie bei einem Notfall?",
    ],
    tasks: [
      { title: "Anfragen vorqualifizieren", desc: "Gewerk, Ort, Dringlichkeit und Fotos werden abgefragt, bevor Sie sich melden." },
      { title: "Fotos und Details sammeln", desc: "Kunden senden Bilder per WhatsApp, Sie sehen vorab, worum es geht." },
      { title: "Besichtigungstermine vereinbaren", desc: "Der Bot schlägt Zeitfenster vor, Sie bestätigen oder passen an." },
    ],
    note: "Für echte Notfälle bleibt der direkte Anruf der richtige Weg – der Chatbot weist auf Ihre Notfallnummer hin.",
    comparison: {
      title: "Digitaler Assistent oder Anrufbeantworter und Rückruf?",
      lead: "Der Assistent ersetzt nicht Ihre Fachberatung vor Ort – er sorgt dafür, dass Anfragen nicht verloren gehen, solange Sie auf der Baustelle sind.",
      rows: [
        { aspect: "Erreichbarkeit", assistant: "Rund um die Uhr, auch während Sie auf der Baustelle sind", phone: "Nur wenn Sie abnehmen oder zurückrufen" },
        { aspect: "Erste Angaben zur Anfrage", assistant: "Gewerk, Ort, Dringlichkeit und Fotos werden vorab gesammelt", phone: "Müssen im Rückruf erst erfragt werden" },
        { aspect: "Fotos vom Schaden", assistant: "Per WhatsApp direkt mitgeschickt", phone: "Oft erst nach dem Rückruf" },
        { aspect: "Mehrere Anfragen gleichzeitig", assistant: "Ja, alle werden aufgenommen", phone: "Verpasste Anrufe, die später zurückgerufen werden müssen" },
        { aspect: "Notfälle", assistant: "Verweis auf Ihre Notfallnummer – hier bleibt der direkte Anruf wichtig", phone: "Direkt im Gespräch" },
        { aspect: "Aufwand für Sie", assistant: "Einmalige Einrichtung, Angaben bei Änderungen pflegen", phone: "Zeit für Rückrufe nach Feierabend" },
      ],
    },
    faq: [
      {
        q: "Kann der Bot Preise für Aufträge nennen?",
        a: "Nur das, was Sie freigeben, zum Beispiel Anfahrtspauschalen oder Richtwerte. Verbindliche Angebote erstellen weiterhin Sie.",
      },
      {
        q: "Wie kommen die Anfragen bei mir an?",
        a: "Zum Beispiel als WhatsApp-Nachricht oder E-Mail mit allen gesammelten Angaben und Fotos.",
      },
      {
        q: "Lohnt sich das für einen kleinen Betrieb?",
        a: "Das hängt davon ab, wie viele Anfragen Sie aktuell verpassen. Im kostenlosen Erstgespräch schauen wir das ehrlich gemeinsam an.",
      },
    ],
  },
  {
    slug: "gastronomie",
    name: "Gastronomie",
    icon: "utensils",
    keyword: "Gastronomie",
    title: "KI-Chatbot für Gastronomie in Bielefeld & OWL",
    description:
      "Reservierungen, Öffnungszeiten und Speisekarte per Chatbot und WhatsApp: Automatisierung für Restaurants, Cafés und Gastronomie in Bielefeld und Ostwestfalen-Lippe.",
    h1: "Mehr Zeit für Ihre Gäste – Gastronomie in Bielefeld & OWL",
    intro:
      "Im Service-Alltag ist keine Zeit fürs Telefon. Ein digitaler Assistent (Chatbot) beantwortet Fragen zu Öffnungszeiten, Speisekarte und Reservierungen sofort und nimmt Reservierungsanfragen auf – damit Ihr Team sich um die Gäste vor Ort kümmern kann.",
    questions: [
      "Haben Sie heute Abend noch einen Tisch für vier Personen?",
      "Wann haben Sie geöffnet?",
      "Gibt es vegetarische oder vegane Gerichte?",
      "Kann ich eine Feier oder Firmenessen bei Ihnen buchen?",
      "Haben Sie Außenplätze und ist Ihr Lokal barrierefrei?",
      "Wo kann ich parken?",
    ],
    tasks: [
      { title: "Reservierungsanfragen aufnehmen", desc: "Datum, Uhrzeit, Personenzahl und Kontakt werden gesammelt und an Sie weitergegeben." },
      { title: "Allgemeine Fragen beantworten", desc: "Öffnungszeiten, Anfahrt, Speisekarte und Hinweise zu Gästen mit Wünschen." },
      { title: "Gruppen- und Eventanfragen bündeln", desc: "Anfragen für Feiern landen geordnet bei Ihnen statt verstreut in Nachrichten." },
    ],
    note: "Verbindliche Auskünfte zu Allergenen gibt weiterhin Ihr Personal – der Chatbot verweist dafür auf Sie.",
    comparison: {
      title: "Digitaler Assistent oder Telefon im Service?",
      lead: "Der Assistent ersetzt nicht die Gastfreundschaft Ihres Teams – er nimmt Ihnen die Fragen ab, die sonst den Service unterbrechen.",
      rows: [
        { aspect: "Erreichbarkeit", assistant: "Rund um die Uhr, auch außerhalb der Öffnungszeiten", phone: "Nur wenn jemand Zeit hat, ans Telefon zu gehen" },
        { aspect: "Öffnungszeiten, Speisekarte, Anfahrt", assistant: "Sofort, immer mit aktuellen Angaben", phone: "Wird im Stress oft kurz oder unvollständig beantwortet" },
        { aspect: "Reservierungsanfragen", assistant: "Datum, Uhrzeit und Personenzahl werden aufgenommen", phone: "Werden am Telefon notiert, wenn der Service es zulässt" },
        { aspect: "Mehrere Anfragen gleichzeitig", assistant: "Ja", phone: "Eine nach der anderen" },
        { aspect: "Allergene und besondere Wünsche", assistant: "Verweis an Ihr Personal – hier bleibt der Mensch zuständig", phone: "Direkt im Gespräch" },
        { aspect: "Aufwand für Sie", assistant: "Einmalige Einrichtung, Speisekarte bei Änderungen pflegen", phone: "Telefonzeit im laufenden Betrieb" },
      ],
    },
    faq: [
      {
        q: "Bucht der Bot Tische verbindlich?",
        a: "Das legen wir gemeinsam fest: entweder nimmt er Anfragen auf und Sie bestätigen, oder er bindet Ihr Reservierungssystem ein, falls vorhanden.",
      },
      {
        q: "Kann er auf der Speisekarte antworten?",
        a: "Ja, auf Basis Ihrer aktuellen Speisekarte. Änderungen pflegen wir mit Ihnen ein.",
      },
      {
        q: "Funktioniert das auch über WhatsApp?",
        a: "Ja, Gäste können über WhatsApp schreiben und bekommen dort dieselben Antworten wie auf Ihrer Website.",
      },
    ],
  },
  {
    slug: "einzelhandel",
    name: "Einzelhandel",
    icon: "bag",
    keyword: "Einzelhandel",
    title: "KI-Chatbot für den Einzelhandel in Bielefeld & OWL",
    description:
      "Produktfragen, Verfügbarkeit und Terminvereinbarung automatisieren: KI-Chatbot und WhatsApp-Automatisierung für Einzelhändler in Bielefeld und Ostwestfalen-Lippe.",
    h1: "Weniger Rückfragen, mehr Kunden im Laden – Einzelhandel in Bielefeld & OWL",
    intro:
      "Kunden fragen vor dem Besuch, ob etwas da ist, was es kostet oder ob sie einen Termin bekommen. Ein digitaler Assistent (Chatbot) beantwortet diese Fragen sofort und bringt Interessenten gezielt ins Geschäft – auch außerhalb der Öffnungszeiten.",
    questions: [
      "Haben Sie dieses Produkt vorrätig?",
      "Bieten Sie eine Beratung oder einen Termin an?",
      "Was sind Ihre Öffnungszeiten, auch an Feiertagen?",
      "Kann ich ein Stück zurücklegen lassen?",
      "Kaufen Sie auch an oder bieten Sie Reparaturen an?",
      "Wie erreiche ich Sie am besten?",
    ],
    tasks: [
      { title: "Produktfragen beantworten", desc: "Auf Basis Ihres Sortiments und Ihrer Hinweise, nicht auf Basis von Vermutungen." },
      { title: "Beratungstermine vereinbaren", desc: "Interessenten buchen einen Termin statt ungeplant im Laden zu stehen." },
      { title: "Anfragen außerhalb der Öffnungszeiten", desc: "Nachrichten am Abend oder Wochenende werden aufgenommen und am nächsten Tag von Ihnen bearbeitet." },
    ],
    comparison: {
      title: "Digitaler Assistent oder Telefon im Laden?",
      lead: "Der Assistent ersetzt nicht die persönliche Beratung im Geschäft – er beantwortet vorab die Fragen, mit denen Kunden sonst anrufen.",
      rows: [
        { aspect: "Erreichbarkeit", assistant: "Rund um die Uhr, auch an Feiertagen", phone: "Nur zu den Öffnungszeiten" },
        { aspect: "Öffnungszeiten, Angebot, Anfahrt", assistant: "Sofort und immer gleich", phone: "Unterbricht die Beratung im Laden" },
        { aspect: "Terminanfragen für Beratung", assistant: "Werden aufgenommen und an Sie übergeben", phone: "Werden am Telefon vereinbart, wenn jemand Zeit hat" },
        { aspect: "Mehrere Anfragen gleichzeitig", assistant: "Ja", phone: "Eine nach der anderen" },
        { aspect: "Beratung, Beurteilung, Verkauf", assistant: "Übergabe an Sie – hier bleibt der Mensch unersetzlich", phone: "Direkt im Gespräch" },
        { aspect: "Aufwand für Sie", assistant: "Einmalige Einrichtung, Angaben bei Änderungen pflegen", phone: "Telefonzeit neben dem Verkauf" },
      ],
    },
    faq: [
      {
        q: "Kann der Bot Lagerbestände abfragen?",
        a: "Nur, wenn ein Warenwirtschaftssystem angebunden werden kann. Ansonsten nimmt er Anfragen auf und Sie antworten verbindlich.",
      },
      {
        q: "Eignet sich das auch für kleine Fachgeschäfte?",
        a: "Ja, gerade dort lohnt es sich oft, weil wenig Personal für Standardfragen zur Verfügung steht.",
      },
      {
        q: "Gibt es Referenzen?",
        a: "Ja, wir haben unter anderem Websites für Juweliere in Bielefeld umgesetzt. Details zeigen wir im persönlichen Gespräch.",
      },
    ],
  },
  {
    slug: "friseure",
    name: "Beauty & Friseure",
    icon: "scissors",
    keyword: "Friseure",
    title: "KI-Chatbot für Friseure & Beauty in Bielefeld & OWL",
    description:
      "Terminbuchung und Erinnerungen per WhatsApp: KI-Chatbot für Friseure, Kosmetik- und Beautysalons in Bielefeld und Ostwestfalen-Lippe.",
    h1: "Termine ohne Telefon – für Friseure & Beauty-Salons in Bielefeld & OWL",
    intro:
      "Mit der Schere in der Hand ans Telefon gehen – das kostet Zeit und Ruhe. Ein digitaler Assistent (Chatbot) nimmt Terminwünsche entgegen, beantwortet Fragen zu Leistungen und Preisen und erinnert Kunden per WhatsApp an ihren Termin.",
    questions: [
      "Haben Sie diese Woche noch einen Termin frei?",
      "Was kostet Färben, Schneiden oder eine Behandlung?",
      "Wie lange dauert der Termin?",
      "Kann ich meinen Termin verschieben oder absagen?",
      "Behandeln Sie auch Herren / Kinder?",
      "Wo kann ich parken?",
    ],
    tasks: [
      { title: "Terminwünsche aufnehmen", desc: "Leistung, Wunschzeit und Kontakt werden abgefragt und an Sie übergeben." },
      { title: "Erinnerungen versenden", desc: "Kunden werden vor dem Termin per WhatsApp erinnert, das kann Ausfälle reduzieren." },
      { title: "Preisliste und Leistungen erklären", desc: "Kunden sehen sofort, was angeboten wird und was es ungefähr kostet." },
    ],
    comparison: {
      title: "Digitaler Assistent oder Telefon im Salon?",
      lead: "Der Assistent ersetzt nicht Ihre Beratung auf dem Stuhl – er nimmt Ihnen die Terminanfragen ab, während Sie die Schere in der Hand haben.",
      rows: [
        { aspect: "Erreichbarkeit", assistant: "Rund um die Uhr, auch am Abend", phone: "Nur wenn Sie gerade nicht am Kunden sind" },
        { aspect: "Fragen zu Leistungen, Preisen und Dauer", assistant: "Sofort, mit Ihren Angaben", phone: "Unterbricht die Behandlung" },
        { aspect: "Terminwünsche", assistant: "Werden aufgenommen, Sie bestätigen oder passen an", phone: "Werden am Telefon notiert" },
        { aspect: "Erinnerungen an Termine", assistant: "Auf Wunsch per WhatsApp", phone: "Manuell oder gar nicht" },
        { aspect: "Beratung zu Haarwunsch und Behandlung", assistant: "Übergabe an Sie – hier bleibt der Mensch unersetzlich", phone: "Direkt im Gespräch" },
        { aspect: "Aufwand für Sie", assistant: "Einmalige Einrichtung, Preise bei Änderungen pflegen", phone: "Telefonzeit zwischen den Kunden" },
      ],
    },
    faq: [
      {
        q: "Kann der Bot direkt in meinen Kalender buchen?",
        a: "Das hängt von Ihrem Terminsystem ab. Wenn eine Anbindung möglich ist, binden wir sie ein, sonst nimmt der Bot Wünsche auf und Sie bestätigen.",
      },
      {
        q: "Was ist mit Absagen und Umbuchungen?",
        a: "Der Bot kann Absage- und Umbuchungswünsche aufnehmen und an Sie weiterleiten.",
      },
      {
        q: "Funktioniert das, wenn ich nur wenige Kunden pro Tag habe?",
        a: "Ja. Gerade bei kleinen Salons spart es oft Rückfragen und Nachrichten außerhalb der Arbeitszeit.",
      },
    ],
  },
  {
    slug: "berater-dienstleister",
    name: "Berater & Dienstleister",
    icon: "briefcase",
    keyword: "Berater und Dienstleister",
    title: "KI-Chatbot für Berater & Dienstleister in Bielefeld & OWL",
    description:
      "Erstgespräche vorqualifizieren und Termine vereinbaren: KI-Chatbot für Berater, Coaches und Dienstleister in Bielefeld und Ostwestfalen-Lippe.",
    h1: "Passende Anfragen statt Zeitfresser – für Berater & Dienstleister in Bielefeld & OWL",
    intro:
      "Nicht jede Anfrage passt zu Ihrem Angebot. Ein digitaler Assistent (Chatbot) stellt die wichtigsten Fragen vorab, beantwortet Standardfragen und vereinbart Erstgespräche – damit Ihr Kalender sich mit passenden Anfragen füllt.",
    questions: [
      "Was genau bieten Sie an und für wen?",
      "Was kostet ein Erstgespräch?",
      "Wie läuft die Zusammenarbeit ab?",
      "Arbeiten Sie auch remote oder nur vor Ort?",
      "Wie schnell kann ich einen Termin bekommen?",
      "Haben Sie Erfahrung in meiner Branche?",
    ],
    tasks: [
      { title: "Anfragen qualifizieren", desc: "Branche, Anliegen und Zeitrahmen werden abgefragt, bevor Sie Zeit investieren." },
      { title: "Erstgespräche terminieren", desc: "Interessenten bekommen Terminvorschläge und eine Bestätigung." },
      { title: "Standardfragen entlasten", desc: "Ablauf, Preise und Leistungen werden einheitlich und jederzeit erklärt." },
    ],
    comparison: {
      title: "Digitaler Assistent oder Kontaktformular und Telefon?",
      lead: "Der Assistent ersetzt nicht Ihr Erstgespräch – er sorgt dafür, dass dort vor allem passende Anfragen ankommen.",
      rows: [
        { aspect: "Erreichbarkeit", assistant: "Rund um die Uhr", phone: "Nur zu Ihren Bürozeiten" },
        { aspect: "Standardfragen zu Angebot und Ablauf", assistant: "Sofort und immer gleich", phone: "Müssen Sie wiederholt selbst beantworten" },
        { aspect: "Vorqualifizierung", assistant: "Wichtige Fragen werden vorab gestellt", phone: "Zeigt sich erst im Erstgespräch" },
        { aspect: "Terminvereinbarung", assistant: "Der Assistent schlägt Erstgespräche vor, Sie bestätigen", phone: "Rückfragen per E-Mail oder Telefon" },
        { aspect: "Individuelle Beratung und Vertrauen", assistant: "Übergabe an Sie – hier zählt der persönliche Kontakt", phone: "Direkt im Gespräch" },
        { aspect: "Aufwand für Sie", assistant: "Einmalige Einrichtung, Angaben bei Änderungen pflegen", phone: "Zeit für Rückfragen und Vorklärung" },
      ],
    },
    faq: [
      {
        q: "Wie erkennt der Bot, ob eine Anfrage passt?",
        a: "Anhand von Kriterien, die Sie mit uns festlegen, zum Beispiel Branche, Budgetrahmen und Zeitplan.",
      },
      {
        q: "Wird mein Auftreten dadurch unpersönlich?",
        a: "Nein, der Bot übernimmt nur das Vorab. Das eigentliche Gespräch führen weiterhin Sie persönlich.",
      },
      {
        q: "Kann der Bot Termine in meinem Kalender eintragen?",
        a: "Wenn Ihr Kalender sich anbinden lässt, ja. Sonst nimmt er Terminwünsche auf und Sie bestätigen.",
      },
    ],
  },
];

export function getBranche(slug: string) {
  return branchen.find((b) => b.slug === slug);
}
