"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const grades = ["Grade 6", "Grade 7", "Grade 8", "Grade 9", "Grade 10"];
const boards  = ["CBSE", "ICSE", "IB", "IGCSE", "State Board"];
const subjects = [
  { id: "math",    label: "Mathematics",      icon: "calculate"       },
  { id: "sci",     label: "Science",           icon: "science"         },
  { id: "hist",    label: "History",           icon: "account_balance" },
  { id: "eng",     label: "English",           icon: "edit_note"       },
  { id: "cs",      label: "Computer Science",  icon: "code"            },
  { id: "geo",     label: "Geography",         icon: "public"          },
  { id: "bio",     label: "Biology",           icon: "biotech"         },
  { id: "chem",    label: "Chemistry",         icon: "science"         },
];
const goals = [
  { id: "exams",    label: "Ace my exams",            icon: "school"         },
  { id: "concept",  label: "Understand concepts deeply",icon: "lightbulb"    },
  { id: "catch",    label: "Catch up on missed topics",icon: "history"       },
  { id: "compet",   label: "Prepare for competitions", icon: "emoji_events"  },
];

const STEPS = ["Your Info", "Subjects", "Goals", "Ready!"];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep]               = useState(0);
  const [grade, setGrade]             = useState("");
  const [board, setBoard]             = useState("");
  const [selectedSubs, setSelectedSubs] = useState<string[]>([]);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);

  const toggleSub  = (id: string) =>
    setSelectedSubs((prev) => prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]);
  const toggleGoal = (id: string) =>
    setSelectedGoals((prev) => prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]);

  const canNext =
    step === 0 ? !!grade && !!board :
    step === 1 ? selectedSubs.length > 0 :
    step === 2 ? selectedGoals.length > 0 :
    true;

  return (
    <div className="min-h-dvh bg-background flex flex-col items-center justify-center px-5 py-12">

      {/* Brand */}
      <div className="flex items-center gap-3 mb-10">
        <div className="w-10 h-10 bg-primary-container rounded-xl flex items-center justify-center">
          <span className="material-symbols-outlined text-white icon-filled">menu_book</span>
        </div>
        <div>
          <h2 className="text-lg font-bold font-jakarta text-on-surface">Schlora</h2>
          <p className="text-[10px] text-outline font-semibold font-lexend tracking-widest uppercase">AI Study Coach</p>
        </div>
      </div>

      {/* Progress dots */}
      <div className="flex items-center gap-2 mb-8">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`flex items-center gap-1.5 transition-all ${i === step ? "opacity-100" : "opacity-50"}`}>
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold font-lexend
                ${i < step  ? "bg-primary text-white" :
                  i === step ? "bg-primary text-white ring-4 ring-primary/20" :
                               "bg-surface-container text-on-surface-variant"}`}>
                {i < step ? <span className="material-symbols-outlined text-[14px]">check</span> : i + 1}
              </div>
              <span className={`text-xs font-semibold font-lexend hidden md:block ${i === step ? "text-primary" : "text-on-surface-variant"}`}>
                {s}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`w-8 h-0.5 rounded-full ${i < step ? "bg-primary" : "bg-surface-container"}`} />
            )}
          </div>
        ))}
      </div>

      {/* Card */}
      <div className="w-full max-w-md bg-white rounded-[2rem] border border-slate-100 tinted-shadow p-8">

        {/* Step 0: Your Info */}
        {step === 0 && (
          <div>
            <h3 className="text-2xl font-bold font-jakarta text-on-surface mb-1">Tell us about yourself</h3>
            <p className="text-sm font-lexend text-on-surface-variant mb-6">We'll personalise your learning experience.</p>

            <div className="mb-5">
              <label className="text-sm font-semibold font-lexend text-on-surface-variant mb-2 block">Your Grade</label>
              <div className="flex flex-wrap gap-2">
                {grades.map((g) => (
                  <button
                    key={g}
                    onClick={() => setGrade(g)}
                    className={`squishy px-4 py-2 rounded-full font-semibold font-lexend text-sm border transition-all
                      ${grade === g
                        ? "bg-primary text-white border-primary shadow-md shadow-indigo-100"
                        : "bg-white border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary"
                      }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold font-lexend text-on-surface-variant mb-2 block">Your Board / Curriculum</label>
              <div className="flex flex-wrap gap-2">
                {boards.map((b) => (
                  <button
                    key={b}
                    onClick={() => setBoard(b)}
                    className={`squishy px-4 py-2 rounded-full font-semibold font-lexend text-sm border transition-all
                      ${board === b
                        ? "bg-secondary text-white border-secondary shadow-md shadow-violet-100"
                        : "bg-white border-outline-variant text-on-surface-variant hover:border-secondary hover:text-secondary"
                      }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 1: Subjects */}
        {step === 1 && (
          <div>
            <h3 className="text-2xl font-bold font-jakarta text-on-surface mb-1">Which subjects do you study?</h3>
            <p className="text-sm font-lexend text-on-surface-variant mb-6">Pick all that apply — you can change this later.</p>
            <div className="grid grid-cols-2 gap-3">
              {subjects.map((s) => {
                const active = selectedSubs.includes(s.id);
                return (
                  <button
                    key={s.id}
                    onClick={() => toggleSub(s.id)}
                    className={`squishy p-4 rounded-2xl border-2 flex items-center gap-3 text-left transition-all
                      ${active
                        ? "border-primary bg-indigo-50"
                        : "border-outline-variant bg-white hover:border-primary/40"
                      }`}
                  >
                    <span className={`material-symbols-outlined text-[20px] ${active ? "text-primary" : "text-on-surface-variant"}`}>
                      {s.icon}
                    </span>
                    <span className={`text-sm font-semibold font-lexend ${active ? "text-primary" : "text-on-surface"}`}>
                      {s.label}
                    </span>
                    {active && <span className="material-symbols-outlined text-primary text-[16px] ml-auto">check_circle</span>}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 2: Goals */}
        {step === 2 && (
          <div>
            <h3 className="text-2xl font-bold font-jakarta text-on-surface mb-1">What are your learning goals?</h3>
            <p className="text-sm font-lexend text-on-surface-variant mb-6">Select everything that matters to you.</p>
            <div className="flex flex-col gap-3">
              {goals.map((g) => {
                const active = selectedGoals.includes(g.id);
                return (
                  <button
                    key={g.id}
                    onClick={() => toggleGoal(g.id)}
                    className={`squishy p-4 rounded-2xl border-2 flex items-center gap-4 text-left transition-all
                      ${active
                        ? "border-secondary bg-violet-50"
                        : "border-outline-variant bg-white hover:border-secondary/40"
                      }`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${active ? "bg-secondary text-white" : "bg-surface-container text-on-surface-variant"}`}>
                      <span className="material-symbols-outlined text-[20px]">{g.icon}</span>
                    </div>
                    <span className={`text-sm font-semibold font-lexend flex-1 ${active ? "text-secondary" : "text-on-surface"}`}>
                      {g.label}
                    </span>
                    {active && <span className="material-symbols-outlined text-secondary text-[20px]">check_circle</span>}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 3: Ready */}
        {step === 3 && (
          <div className="flex flex-col items-center text-center py-4">
            <div
              className="w-24 h-24 bg-secondary-container rounded-3xl flex items-center justify-center mb-6 shadow-xl"
              style={{ boxShadow: "0 12px 32px rgba(107,56,212,0.3)" }}
            >
              <span className="material-symbols-outlined text-white text-5xl icon-filled">smart_toy</span>
            </div>
            <h3 className="text-2xl font-bold font-jakarta text-on-surface mb-3">You're all set, Alex! 🎉</h3>
            <p className="text-sm font-lexend text-on-surface-variant leading-relaxed mb-6">
              I've prepared a personalised study path for <strong className="text-on-surface">{grade}</strong> ({board}).
              Let's start with your first session!
            </p>
            <div className="w-full bg-surface-container-low rounded-2xl p-4 text-left mb-6">
              <p className="text-xs font-bold font-lexend text-on-surface-variant uppercase tracking-wider mb-3">Your profile</p>
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-lexend text-on-surface-variant">Grade</span>
                  <span className="text-sm font-semibold font-lexend text-on-surface">{grade}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-lexend text-on-surface-variant">Board</span>
                  <span className="text-sm font-semibold font-lexend text-on-surface">{board}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-lexend text-on-surface-variant">Subjects</span>
                  <span className="text-sm font-semibold font-lexend text-on-surface">{selectedSubs.length} selected</span>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Navigation */}
      <div className="flex gap-3 mt-6 w-full max-w-md">
        {step > 0 && step < 3 && (
          <button
            onClick={() => setStep((s) => s - 1)}
            className="squishy flex-1 h-14 bg-white border border-outline-variant text-on-surface-variant font-semibold font-lexend rounded-2xl flex items-center justify-center gap-2 hover:border-primary hover:text-primary transition-all"
          >
            <span className="material-symbols-outlined text-[20px]">arrow_back</span>
            Back
          </button>
        )}
        {step < 3 ? (
          <button
            onClick={() => setStep((s) => s + 1)}
            disabled={!canNext}
            className={`squishy flex-1 h-14 btn-gradient text-white font-semibold font-lexend rounded-2xl flex items-center justify-center gap-2 transition-all
              ${!canNext ? "opacity-40 cursor-not-allowed" : ""}`}
          >
            Continue
            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
          </button>
        ) : (
          <button
            onClick={() => router.push("/dashboard")}
            className="squishy flex-1 h-14 btn-gradient text-white font-semibold font-lexend rounded-2xl flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px] icon-filled">play_circle</span>
            Start Learning!
          </button>
        )}
      </div>
    </div>
  );
}
