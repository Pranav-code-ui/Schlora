"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const MOCK_QUESTIONS = [
  {
    id: "q1",
    text: "Which of the following is an irrational number?",
    options: { A: "√4", B: "√2", C: "22/7", D: "0.5" },
  },
  {
    id: "q2",
    text: "The degree of the polynomial 3x³ + 2x² - x + 5 is:",
    options: { A: "1", B: "2", C: "3", D: "5" },
  },
  {
    id: "q3",
    text: "If p(x) = x² - 5x + 6, then p(2) = ?",
    options: { A: "0", B: "1", C: "-1", D: "2" },
  },
  {
    id: "q4",
    text: "The point (0, 5) lies on which axis?",
    options: { A: "X-axis", B: "Y-axis", C: "Origin", D: "Neither axis" },
  },
  {
    id: "q5",
    text: "A linear equation in two variables has how many solutions?",
    options: { A: "Only one", B: "Exactly two", C: "Infinitely many", D: "No solution" },
  },
];

type QuizResult = {
  score: number;
  total: number;
  percentage: number;
  results: Array<{ questionId: string; isCorrect: boolean; correctAnswer: string; explanation: string }>;
};

export default function AssessPage() {
  const router = useRouter();
  const [current, setCurrent]     = useState(0);
  const [answers, setAnswers]     = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult]       = useState<QuizResult | null>(null);
  const [loading, setLoading]     = useState(false);

  const question = MOCK_QUESTIONS[current];
  const totalQ   = MOCK_QUESTIONS.length;
  const progress = Math.round(((current + 1) / totalQ) * 100);

  const selectAnswer = (option: string) => {
    setAnswers((prev) => ({ ...prev, [question.id]: option }));
  };

  const handleNext = () => {
    if (current < totalQ - 1) setCurrent((c) => c + 1);
  };

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    // Mock result for demo
    setResult({
      score: 4, total: 5, percentage: 80,
      results: MOCK_QUESTIONS.map((q, i) => ({
        questionId:    q.id,
        isCorrect:     i !== 2,
        correctAnswer: ["B", "C", "A", "B", "C"][i],
        explanation:   "This is the explanation for this question.",
      })),
    });
    setSubmitted(true);
    setLoading(false);
  };

  // Results screen
  if (submitted && result) {
    return (
      <div className="min-h-dvh bg-background flex flex-col items-center justify-center px-5 py-12">
        <div className="w-full max-w-lg">
          {/* Score card */}
          <div className="bg-white p-8 rounded-3xl border border-slate-100 tinted-shadow text-center mb-6">
            <div
              className={`w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-bold font-jakarta
                ${result.percentage >= 80 ? "bg-emerald-50 text-emerald-600" : result.percentage >= 60 ? "bg-amber-50 text-amber-600" : "bg-red-50 text-error"}`}
            >
              {result.percentage}%
            </div>
            <h2 className="text-2xl font-bold font-jakarta text-on-surface mb-1">
              {result.percentage >= 80 ? "Excellent! 🎉" : result.percentage >= 60 ? "Good job! 👍" : "Keep practicing! 💪"}
            </h2>
            <p className="text-sm font-lexend text-on-surface-variant mb-6">
              You scored {result.score} out of {result.total} questions correctly.
            </p>
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[
                { label: "Score",    value: `${result.score}/${result.total}` },
                { label: "Correct",  value: result.score                      },
                { label: "Wrong",    value: result.total - result.score        },
              ].map((s) => (
                <div key={s.label} className="bg-surface-container-low p-3 rounded-xl">
                  <p className="text-lg font-bold font-jakarta text-on-surface">{s.value}</p>
                  <p className="text-xs font-lexend text-on-surface-variant">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Answers review */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 tinted-shadow mb-6">
            <h3 className="text-sm font-bold font-jakarta text-on-surface mb-4">Answer Review</h3>
            <div className="flex flex-col gap-4">
              {MOCK_QUESTIONS.map((q, i) => {
                const res = result.results[i];
                return (
                  <div key={q.id} className={`p-4 rounded-xl border ${res.isCorrect ? "bg-emerald-50 border-emerald-200" : "bg-red-50 border-red-200"}`}>
                    <div className="flex items-start gap-2 mb-2">
                      <span className={`material-symbols-outlined text-[18px] flex-shrink-0 ${res.isCorrect ? "text-emerald-600" : "text-error"}`}>
                        {res.isCorrect ? "check_circle" : "cancel"}
                      </span>
                      <p className="text-sm font-lexend text-on-surface">{q.text}</p>
                    </div>
                    <p className="text-xs font-lexend text-on-surface-variant ml-6">
                      <strong>Correct:</strong> {res.correctAnswer} — {q.options[res.correctAnswer as keyof typeof q.options]}
                    </p>
                    {!res.isCorrect && (
                      <p className="text-xs font-lexend text-on-surface-variant ml-6 mt-1">
                        <strong>Your answer:</strong> {answers[q.id] ?? "Not answered"}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex gap-3">
            <Link href="/tests" className="squishy flex-1 py-3 bg-white border border-outline-variant text-on-surface-variant rounded-xl font-semibold font-lexend text-sm text-center hover:border-primary hover:text-primary transition-all">
              Back to Tests
            </Link>
            <Link href="/dashboard" className="squishy flex-1 py-3 btn-gradient text-white rounded-xl font-semibold font-lexend text-sm text-center flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-[16px]">dashboard</span>
              Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Quiz screen
  return (
    <div className="min-h-dvh bg-background flex flex-col">

      {/* Top bar */}
      <header className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md border-b border-slate-100 h-16 flex items-center justify-between px-5 z-40">
        <button onClick={() => router.back()} className="flex items-center gap-1 text-sm font-semibold font-lexend text-on-surface-variant hover:text-on-surface transition-colors">
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          Quit
        </button>
        <div className="text-sm font-bold font-lexend text-on-surface">
          Question {current + 1} of {totalQ}
        </div>
        <div className="text-sm font-semibold font-lexend text-primary">Mathematics</div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-5 pt-24 pb-12">
        <div className="w-full max-w-lg">

          {/* Progress bar */}
          <div className="mb-6">
            <div className="flex justify-between text-xs font-lexend text-on-surface-variant mb-2">
              <span>{Math.round(Object.keys(answers).length / totalQ * 100)}% answered</span>
              <span>{totalQ - Object.keys(answers).length} left</span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full btn-gradient rounded-full transition-all shimmer" style={{ width: `${progress}%` }} />
            </div>
          </div>

          {/* Question card */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 tinted-shadow mb-5">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs font-bold font-lexend text-primary bg-primary-fixed px-2.5 py-1 rounded-full">
                Q{current + 1}
              </span>
            </div>
            <h2 className="text-lg font-semibold font-jakarta text-on-surface leading-relaxed">{question.text}</h2>
          </div>

          {/* Options */}
          <div className="flex flex-col gap-3 mb-8">
            {(Object.entries(question.options) as [string, string][]).map(([key, val]) => {
              const selected = answers[question.id] === key;
              return (
                <button
                  key={key}
                  onClick={() => selectAnswer(key)}
                  className={`squishy p-4 rounded-2xl border-2 text-left flex items-center gap-4 transition-all font-lexend
                    ${selected
                      ? "border-primary bg-indigo-50"
                      : "border-outline-variant bg-white hover:border-primary/40"
                    }`}
                >
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0
                    ${selected ? "bg-primary text-white" : "bg-surface-container text-on-surface-variant"}`}>
                    {key}
                  </span>
                  <span className={`text-sm ${selected ? "text-primary font-semibold" : "text-on-surface"}`}>{val}</span>
                  {selected && <span className="material-symbols-outlined text-primary text-[18px] ml-auto">check_circle</span>}
                </button>
              );
            })}
          </div>

          {/* Navigation */}
          <div className="flex gap-3">
            {current > 0 && (
              <button
                onClick={() => setCurrent((c) => c - 1)}
                className="squishy flex-1 h-14 bg-white border border-outline-variant text-on-surface-variant rounded-2xl font-semibold font-lexend flex items-center justify-center gap-2 hover:border-primary hover:text-primary transition-all"
              >
                <span className="material-symbols-outlined text-[20px]">arrow_back</span>
                Previous
              </button>
            )}
            {current < totalQ - 1 ? (
              <button
                onClick={handleNext}
                disabled={!answers[question.id]}
                className={`squishy flex-1 h-14 btn-gradient text-white rounded-2xl font-semibold font-lexend flex items-center justify-center gap-2 ${!answers[question.id] ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                Next
                <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={loading || Object.keys(answers).length < totalQ}
                className={`squishy flex-1 h-14 btn-gradient text-white rounded-2xl font-semibold font-lexend flex items-center justify-center gap-2 ${loading ? "opacity-70" : ""}`}
              >
                {loading ? (
                  <span className="material-symbols-outlined animate-spin text-[20px]">progress_activity</span>
                ) : (
                  <><span className="material-symbols-outlined text-[18px]">check</span> Submit</>
                )}
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
