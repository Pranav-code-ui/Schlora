"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

const STYLES = [
  { id: "simple",   label: "Simple",   icon: "lightbulb"    },
  { id: "detailed", label: "Detailed", icon: "article"      },
  { id: "example",  label: "Examples", icon: "school"       },
] as const;

export default function TopicLearnPage() {
  const params = useParams();
  const subject   = decodeURIComponent(params.subject as string);
  const topicSlug = decodeURIComponent(params.topic   as string);
  const topicName = topicSlug.replace(/-/g, " ");

  const [style, setStyle]       = useState<"simple" | "detailed" | "example">("simple");
  const [content, setContent]   = useState("");
  const [loading, setLoading]   = useState(false);
  const [question, setQuestion] = useState("");
  const [chatLog, setChatLog]   = useState<Array<{ role: "user" | "assistant"; text: string }>>([]);
  const [chatLoading, setChatLoading] = useState(false);

  const fetchExplanation = async (s: typeof style) => {
    setLoading(true);
    setContent("");
    try {
      const res = await fetch("/api/ai/explain", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ topic: topicName, subject, grade: 9, board: "CBSE", style: s }),
      });
      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      if (!reader) return;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        setContent((prev) => prev + decoder.decode(value));
      }
    } catch {
      setContent("Sorry, Coach Alex is unavailable right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchExplanation(style); }, []);

  const handleStyleChange = (s: typeof style) => {
    setStyle(s);
    fetchExplanation(s);
  };

  const handleAskQuestion = async () => {
    if (!question.trim()) return;
    const userMsg = question.trim();
    setQuestion("");
    setChatLog((prev) => [...prev, { role: "user", text: userMsg }]);
    setChatLoading(true);
    try {
      const res = await fetch("/api/ai/coach", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({
          messages: [
            ...chatLog.map((m) => ({ role: m.role, content: m.text })),
            { role: "user", content: `About "${topicName}" (${subject}): ${userMsg}` },
          ],
        }),
      });
      const { reply } = await res.json();
      setChatLog((prev) => [...prev, { role: "assistant", text: reply }]);
    } catch {
      setChatLog((prev) => [...prev, { role: "assistant", text: "Sorry, I couldn't answer that right now." }]);
    } finally {
      setChatLoading(false);
    }
  };

  return (
    <div className="min-h-dvh bg-background">

      {/* Top bar */}
      <header className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md border-b border-slate-100 h-16 flex items-center gap-3 px-5 z-40">
        <Link href="/learn" className="flex items-center gap-1 text-sm font-semibold font-lexend text-on-surface-variant hover:text-on-surface transition-colors">
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          Learn
        </Link>
        <span className="text-slate-200">/</span>
        <span className="text-sm font-semibold font-lexend text-on-surface-variant">{subject}</span>
        <span className="text-slate-200">/</span>
        <span className="text-sm font-semibold font-lexend text-primary truncate">{topicName}</span>
      </header>

      <main className="max-w-3xl mx-auto px-5 pt-24 pb-16">

        {/* Topic title */}
        <div className="mb-6">
          <span className="text-xs font-bold font-lexend text-primary uppercase tracking-wider">{subject}</span>
          <h1 className="text-3xl font-bold font-jakarta text-on-background mt-1">{topicName}</h1>
        </div>

        {/* Style switcher */}
        <div className="flex gap-2 mb-8 p-1 bg-surface-container rounded-2xl w-fit">
          {STYLES.map((s) => (
            <button
              key={s.id}
              onClick={() => handleStyleChange(s.id)}
              className={`squishy flex items-center gap-2 px-4 py-2 rounded-xl font-semibold font-lexend text-sm transition-all
                ${style === s.id
                  ? "bg-white text-primary shadow-sm"
                  : "text-on-surface-variant hover:text-on-surface"
                }`}
            >
              <span className="material-symbols-outlined text-[16px]">{s.icon}</span>
              {s.label}
            </button>
          ))}
        </div>

        {/* Coach explanation */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 tinted-shadow mb-6 min-h-[200px]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl bg-secondary-container flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-white text-[16px] icon-filled">smart_toy</span>
            </div>
            <div>
              <p className="text-sm font-semibold font-lexend text-secondary">Coach Alex</p>
              <p className="text-xs font-lexend text-on-surface-variant">{style === "simple" ? "Simple explanation" : style === "detailed" ? "Detailed explanation" : "With examples"}</p>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center gap-3 text-on-surface-variant">
              <span className="material-symbols-outlined animate-spin text-secondary">progress_activity</span>
              <span className="text-sm font-lexend">Coach Alex is thinking...</span>
            </div>
          ) : (
            <div className="prose prose-sm max-w-none font-lexend text-on-surface leading-relaxed whitespace-pre-wrap">
              {content}
            </div>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-3 mb-8">
          <button
            onClick={() => fetchExplanation(style)}
            className="squishy flex items-center gap-2 px-4 py-2 bg-white border border-outline-variant text-on-surface-variant rounded-full font-semibold font-lexend text-sm hover:border-secondary hover:text-secondary transition-all"
          >
            <span className="material-symbols-outlined text-[16px]">refresh</span>
            Explain Differently
          </button>
          <Link
            href={`/tests?topic=${encodeURIComponent(topicName)}&subject=${encodeURIComponent(subject)}`}
            className="squishy flex items-center gap-2 px-4 py-2 btn-gradient text-white rounded-full font-semibold font-lexend text-sm"
          >
            <span className="material-symbols-outlined text-[16px]">quiz</span>
            Take a Quiz
          </Link>
        </div>

        {/* Follow-up chat */}
        <div className="bg-white p-5 rounded-3xl border border-slate-100 tinted-shadow">
          <h3 className="text-sm font-bold font-jakarta text-on-surface mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary text-[18px] icon-filled">smart_toy</span>
            Ask a follow-up question
          </h3>

          {chatLog.length > 0 && (
            <div className="flex flex-col gap-4 mb-4 max-h-64 overflow-y-auto thin-scroll pr-2">
              {chatLog.map((msg, i) => (
                <div key={i} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${msg.role === "assistant" ? "bg-secondary-container" : "bg-surface-container"}`}>
                    <span className={`material-symbols-outlined text-[14px] ${msg.role === "assistant" ? "text-white icon-filled" : "text-primary"}`}>
                      {msg.role === "assistant" ? "smart_toy" : "person"}
                    </span>
                  </div>
                  <div className={`p-3 rounded-2xl text-sm font-lexend max-w-[80%] leading-relaxed ${msg.role === "assistant" ? "msg-ai coach-bubble" : "msg-user"}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {chatLoading && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-xl bg-secondary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-[14px] icon-filled animate-pulse">smart_toy</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-surface-container-low text-xs font-lexend text-on-surface-variant">
                    Thinking...
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="flex gap-2">
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAskQuestion()}
              placeholder="Ask anything about this topic..."
              className="flex-1 h-12 px-4 bg-surface-container-low border-2 border-transparent focus:border-primary focus:bg-white rounded-xl font-lexend text-sm outline-none transition-all"
            />
            <button
              onClick={handleAskQuestion}
              disabled={!question.trim() || chatLoading}
              className="squishy w-12 h-12 btn-gradient text-white rounded-xl flex items-center justify-center disabled:opacity-50"
            >
              <span className="material-symbols-outlined text-[18px]">send</span>
            </button>
          </div>
        </div>

      </main>
    </div>
  );
}
