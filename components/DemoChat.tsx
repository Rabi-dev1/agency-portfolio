"use client";

import { useState, useRef, useEffect } from "react";

type Msg = { id: string; role: "user" | "assistant"; content: string };

export default function DemoChat({
  slug,
  name,
  greeting,
  quickReplies,
}: {
  slug: string;
  name: string;
  greeting: string;
  quickReplies: string[];
}) {
  const [messages, setMessages] = useState<Msg[]>([{ id: "init", role: "assistant", content: greeting }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  async function send(text: string) {
    const t = text.trim();
    if (!t || loading) return;
    const userMsg: Msg = { id: `u-${Date.now()}`, role: "user", content: t };
    const next = [...messages, userMsg];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ demo: slug, messages: next.map(({ role, content }) => ({ role, content })) }),
      });
      const data = await res.json();
      setMessages((p) => [
        ...p,
        { id: `a-${Date.now()}`, role: "assistant", content: data.reply ?? "Bitte versuchen Sie es nochmal." },
      ]);
    } catch {
      setMessages((p) => [
        ...p,
        { id: `e-${Date.now()}`, role: "assistant", content: "Gerade technische Schwierigkeiten. Bitte später nochmal versuchen." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const html = (c: string) =>
    c
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br/>");

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden flex flex-col" style={{ height: "min(620px, 75vh)" }}>
      <div className="bg-slate-900 text-white px-5 py-4 flex items-center gap-3">
        <span className="w-2.5 h-2.5 bg-green-400 rounded-full" aria-hidden="true" />
        <div>
          <p className="font-bold leading-tight">{name}</p>
          <p className="text-xs text-slate-400">Digitaler Assistent · Demo</p>
        </div>
      </div>

      <div ref={scroller} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-slate-50">
        {messages.map((m) =>
          m.role === "user" ? (
            <div key={m.id} className="flex justify-end">
              <div className="max-w-[85%] bg-blue-700 text-white px-4 py-3 rounded-2xl rounded-tr-sm text-sm leading-relaxed">
                {m.content}
              </div>
            </div>
          ) : (
            <div key={m.id} className="flex">
              <div
                className="max-w-[85%] bg-white text-slate-800 px-4 py-3 rounded-2xl rounded-tl-sm shadow-sm border border-slate-100 text-sm leading-relaxed"
                dangerouslySetInnerHTML={{ __html: html(m.content) }}
              />
            </div>
          )
        )}
        {messages.length === 1 && !loading && (
          <div className="flex flex-wrap gap-2 pt-1">
            {quickReplies.map((q) => (
              <button
                key={q}
                onClick={() => send(q)}
                className="bg-white border border-blue-200 text-blue-700 text-xs font-medium px-3 py-1.5 rounded-full hover:bg-blue-50 transition-colors"
              >
                {q}
              </button>
            ))}
          </div>
        )}
        {loading && <p className="text-xs text-slate-400 px-1">schreibt …</p>}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="px-3 pb-3 pt-2 bg-white flex gap-2 border-t border-slate-100"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Frage stellen …"
          aria-label="Ihre Frage"
          maxLength={500}
          disabled={loading}
          className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={!input.trim() || loading}
          aria-label="Senden"
          className="bg-blue-700 hover:bg-blue-600 disabled:bg-slate-200 text-white disabled:text-slate-400 px-4 rounded-xl text-sm font-semibold transition-colors"
        >
          Senden
        </button>
      </form>
    </div>
  );
}
