import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import MobileNav from "@/components/MobileNav";
import Link from "next/link";

const testTypes = [
  { type: "quiz",  label: "Quick Quiz",    questions: 5,  time: "10 min",  icon: "quiz",          color: "text-primary",    bg: "bg-indigo-50",   border: "border-primary"   },
  { type: "test",  label: "Chapter Test",  questions: 20, time: "40 min",  icon: "assignment",    color: "text-secondary",  bg: "bg-violet-50",   border: "border-secondary" },
  { type: "exam",  label: "Full Exam",     questions: 50, time: "90 min",  icon: "school",        color: "text-emerald-600",bg: "bg-emerald-50",  border: "border-emerald-400"},
];

const subjects = ["Mathematics", "Science", "Social Science", "English", "Hindi", "Computer Science"];

const pastTests = [
  { subject: "Chemistry",   topic: "Periodic Table",          type: "quiz",  score: 92, total: 100, date: "Apr 22", icon: "science",       color: "text-emerald-600", bg: "bg-emerald-50" },
  { subject: "Mathematics", topic: "Quadratic Equations",     type: "test",  score: 78, total: 100, date: "Apr 20", icon: "calculate",     color: "text-primary",     bg: "bg-indigo-50"  },
  { subject: "Physics",     topic: "Newton's Laws of Motion", type: "quiz",  score: 54, total: 100, date: "Apr 18", icon: "electric_bolt", color: "text-error",       bg: "bg-red-50"     },
  { subject: "English",     topic: "Creative Writing",        type: "quiz",  score: 88, total: 100, date: "Apr 15", icon: "edit_note",     color: "text-pink-600",    bg: "bg-pink-50"    },
];

const scoreColor = (s: number) =>
  s >= 80 ? "text-emerald-600" : s >= 60 ? "text-amber-600" : "text-error";

export default function TestsPage() {
  return (
    <div className="min-h-dvh bg-background">
      <Sidebar />
      <TopBar title="Tests" />

      <main className="md:pl-72 pt-16 pb-24 md:pb-10">
        <div className="max-w-[1000px] mx-auto px-5 py-8">

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold font-jakarta text-on-background">Tests & Quizzes</h1>
            <p className="text-sm font-lexend text-on-surface-variant mt-1">
              Practice with AI-generated quizzes tailored to your curriculum.
            </p>
          </div>

          {/* Start a new test */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 tinted-shadow mb-8">
            <h2 className="text-base font-bold font-jakarta text-on-surface mb-5">Start a New Test</h2>

            {/* Type selector */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
              {testTypes.map((t, i) => (
                <div
                  key={t.type}
                  className={`squishy p-4 rounded-2xl border-2 cursor-pointer transition-all
                    ${i === 0 ? `${t.border} ${t.bg}` : "border-outline-variant bg-white hover:border-primary/30"}`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`material-symbols-outlined ${i === 0 ? t.color : "text-on-surface-variant"} text-[22px]`}>{t.icon}</span>
                    <span className={`text-sm font-bold font-lexend ${i === 0 ? t.color : "text-on-surface"}`}>{t.label}</span>
                  </div>
                  <p className="text-xs font-lexend text-on-surface-variant">{t.questions} questions · ~{t.time}</p>
                </div>
              ))}
            </div>

            {/* Subject selector */}
            <div className="mb-5">
              <label className="text-sm font-semibold font-lexend text-on-surface-variant mb-2 block">Choose Subject</label>
              <div className="flex flex-wrap gap-2">
                {subjects.map((s, i) => (
                  <button
                    key={s}
                    className={`squishy px-4 py-2 rounded-full font-semibold font-lexend text-sm border transition-all
                      ${i === 0
                        ? "bg-primary text-white border-primary"
                        : "bg-white border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary"
                      }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Topic input */}
            <div className="mb-5">
              <label className="text-sm font-semibold font-lexend text-on-surface-variant mb-2 block">Topic (optional)</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-[20px] group-focus-within:text-primary transition-colors">
                  search
                </span>
                <input
                  type="text"
                  placeholder="e.g. Quadratic Equations, Atoms and Molecules..."
                  className="w-full h-12 pl-11 pr-4 bg-surface-container-low border-2 border-transparent focus:border-primary focus:bg-white rounded-xl font-lexend text-sm outline-none transition-all"
                />
              </div>
            </div>

            <Link
              href="/assess/new"
              className="squishy inline-flex items-center gap-2 px-6 py-3 btn-gradient text-white font-semibold font-lexend text-sm rounded-xl"
            >
              <span className="material-symbols-outlined text-[18px]">play_circle</span>
              Start Quiz Now
            </Link>
          </div>

          {/* Past tests */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold font-jakarta text-on-surface">Past Tests</h2>
              <span className="text-xs font-semibold font-lexend text-primary cursor-pointer hover:underline">View all</span>
            </div>

            <div className="flex flex-col gap-3">
              {pastTests.map((t, i) => (
                <div
                  key={i}
                  className="bg-white p-4 rounded-2xl border border-slate-100 tinted-shadow flex items-center gap-4 hover:shadow-md transition-all cursor-pointer group"
                >
                  <div className={`w-11 h-11 rounded-xl ${t.bg} flex items-center justify-center flex-shrink-0`}>
                    <span className={`material-symbols-outlined ${t.color} text-[20px]`}>{t.icon}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold font-lexend text-on-surface">{t.topic}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs font-lexend text-on-surface-variant">{t.subject}</span>
                      <span className="text-outline text-xs">·</span>
                      <span className="text-[10px] font-bold font-lexend text-secondary bg-secondary-fixed px-2 py-0.5 rounded-full capitalize">{t.type}</span>
                      <span className="text-outline text-xs">·</span>
                      <span className="text-xs font-lexend text-outline">{t.date}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-xl font-bold font-jakarta ${scoreColor(t.score)}`}>{t.score}%</p>
                    <p className="text-[10px] font-lexend text-on-surface-variant">Score</p>
                  </div>
                  <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors text-[20px]">chevron_right</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>

      <MobileNav />
    </div>
  );
}
