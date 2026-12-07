import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DemoChat from "@/components/DemoChat";
import { demos, getDemo } from "@/lib/demos";

export const dynamicParams = false;

export function generateStaticParams() {
  return demos.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const d = getDemo(slug);
  return {
    title: d ? `Chatbot-Demo für ${d.name} | Teutopilot` : "Demo | Teutopilot",
    robots: { index: false, follow: false },
  };
}

export default async function DemoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = getDemo(slug);
  if (!d) notFound();

  return (
    <main className="bg-slate-50 min-h-[80vh] px-5 py-10">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6 text-center">
          <p className="inline-block text-xs font-bold uppercase tracking-widest text-amber-800 bg-amber-50 border border-amber-200 rounded-full px-3 py-1 mb-4">
            Demo von Teutopilot
          </p>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-2">
            So könnte der Assistent für {d.name} antworten
          </h1>
          <p className="text-slate-600 text-sm leading-relaxed">
            Stellen Sie Fragen, wie es Ihre Interessenten tun würden – auch abends und am Wochenende.{" "}
            {d.fictional
              ? "Dies ist ein fiktiver Beispielbetrieb."
              : "Die Antworten basieren auf öffentlich verfügbaren Angaben und sind nicht offiziell vom Betrieb bestätigt."}
          </p>
        </div>

        <DemoChat slug={d.slug} name={d.name} greeting={d.greeting} quickReplies={d.quickReplies} />

        <div className="mt-6 text-center text-sm text-slate-600">
          <p className="mb-3">Gefällt Ihnen das? Wir richten das gern für Ihren Betrieb ein – in wenigen Tagen.</p>
          <a
            href="https://wa.me/4917687910568"
            className="inline-block bg-blue-700 hover:bg-blue-800 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            Per WhatsApp melden
          </a>
          <p className="mt-4 text-xs text-slate-500">
            Chat-Nachrichten werden per KI verarbeitet ·{" "}
            <a href="/datenschutz" className="underline">Datenschutz</a>
          </p>
        </div>
      </div>
    </main>
  );
}
