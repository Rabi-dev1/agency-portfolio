import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icons";
import { branchen, getBranche } from "@/lib/branchen";

const WHATSAPP_URL = "https://wa.me/4917687910568";
const BASE = "https://teutopilot.de";

export const dynamicParams = false;

export function generateStaticParams() {
  return branchen.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const b = getBranche(slug);
  if (!b) return {};
  return {
    title: `${b.title} | Teutopilot`,
    description: b.description,
    alternates: { canonical: `/branchen/${b.slug}` },
    openGraph: {
      title: `${b.title} | Teutopilot`,
      description: b.description,
      url: `/branchen/${b.slug}`,
      siteName: "Teutopilot",
      locale: "de_DE",
      type: "website",
    },
  };
}

export default async function BranchePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const b = getBranche(slug);
  if (!b) notFound();

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: b.faq.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Startseite", item: BASE },
        { "@type": "ListItem", position: 2, name: "Leistungen", item: `${BASE}/services` },
        { "@type": "ListItem", position: 3, name: b.name, item: `${BASE}/branchen/${b.slug}` },
      ],
    },
  ];

  const others = branchen.filter((x) => x.slug !== b.slug);

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="bg-slate-900 text-white py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <nav aria-label="Brotkrumen" className="text-sm text-slate-400 mb-6">
            <Link href="/" className="hover:text-white">Start</Link> /{" "}
            <Link href="/services" className="hover:text-white">Leistungen</Link> /{" "}
            <span className="text-slate-300">{b.name}</span>
          </nav>
          <div className="w-12 h-12 rounded-xl bg-blue-600/20 text-blue-300 flex items-center justify-center mb-5">
            <Icon name={b.icon} className="w-6 h-6" />
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight mb-5">{b.h1}</h1>
          <p className="text-slate-300 text-lg leading-8 max-w-3xl mb-8">{b.intro}</p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-7 py-3.5 rounded-xl transition-colors"
            >
              Kostenloses Erstgespräch
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold px-7 py-3.5 rounded-xl transition-colors"
            >
              Per WhatsApp schreiben
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <p className="text-blue-700 font-semibold text-sm uppercase tracking-widest mb-3">Typische Kundenfragen</p>
          <h2 className="text-3xl font-extrabold text-slate-900 mb-8">
            Welche Fragen übernimmt der Assistent für {b.name}?
          </h2>
          <ul className="grid sm:grid-cols-2 gap-4">
            {b.questions.map((q) => (
              <li key={q} className="flex gap-3 bg-slate-50 border border-slate-100 rounded-xl p-4">
                <span className="mt-0.5 w-6 h-6 shrink-0 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center">
                  <Icon name="chat" className="w-3.5 h-3.5" />
                </span>
                <span className="text-slate-700 text-sm leading-relaxed">„{q}“</span>
              </li>
            ))}
          </ul>
          <p className="text-slate-500 text-sm mt-5">
            Beispiele für häufige Fragen – welche Antworten der Assistent gibt, legen Sie mit uns fest.
          </p>
        </div>
      </section>

      <section className="py-20 px-6 bg-slate-50 border-y border-slate-100">
        <div className="max-w-5xl mx-auto">
          <p className="text-blue-700 font-semibold text-sm uppercase tracking-widest mb-3">Was er übernimmt</p>
          <h2 className="text-3xl font-extrabold text-slate-900 mb-8">Entlastung im Alltag</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {b.tasks.map(({ title, desc }) => (
              <div key={title} className="bg-white border border-slate-100 rounded-2xl p-6">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center mb-4">
                  <Icon name="check" className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          {b.note && (
            <p className="mt-6 text-sm text-slate-600 bg-white border border-slate-200 rounded-xl p-4">{b.note}</p>
          )}
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-8 text-center">Häufige Fragen</h2>
          <div className="space-y-3">
            {b.faq.map(({ q, a }) => (
              <details
                key={q}
                className="group bg-slate-50 border border-slate-100 rounded-2xl open:bg-white open:shadow-md open:border-blue-100"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-6 py-5 font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                  {q}
                  <svg
                    className="w-5 h-5 text-blue-700 shrink-0 transition-transform group-open:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="px-6 pb-5 text-slate-600 text-sm leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {b.comparison && (
        <section className="py-20 px-6 bg-white">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-4">{b.comparison.title}</h2>
            <p className="text-slate-600 leading-relaxed mb-8 max-w-3xl">{b.comparison.lead}</p>
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-700">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-bold"> </th>
                    <th scope="col" className="px-5 py-3 font-bold text-blue-800">Digitaler Assistent</th>
                    <th scope="col" className="px-5 py-3 font-bold">Telefon im Büro</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {b.comparison.rows.map((r) => (
                    <tr key={r.aspect} className="align-top">
                      <th scope="row" className="px-5 py-4 font-semibold text-slate-900">{r.aspect}</th>
                      <td className="px-5 py-4 text-slate-700">{r.assistant}</td>
                      <td className="px-5 py-4 text-slate-600">{r.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      <section className="py-16 px-6 bg-slate-900 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-4">
            Passt das zu Ihrem Betrieb?
          </h2>
          <p className="text-slate-300 mb-7">
            In einem kostenlosen 15-Minuten-Gespräch klären wir, welche Anfragen bei Ihnen heute verloren gehen
            und was wir Ihnen abnehmen können. Unverbindlich.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-3.5 rounded-xl transition-colors"
          >
            Gespräch vereinbaren
          </Link>
        </div>
      </section>

      <section className="py-12 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Weitere Branchen</p>
          <ul className="flex flex-wrap gap-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/branchen/${o.slug}`}
                  className="inline-block text-sm text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg px-3 py-2"
                >
                  {o.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
