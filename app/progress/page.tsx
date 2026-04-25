import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import MobileNav from "@/components/MobileNav";

const subjects = [
  { name: "Mathematics",        pct: 72, icon: "calculate",       color: "text-primary",      bar: "bg-primary",        bg: "bg-indigo-50",   label: "Good",      labelColor: "bg-primary/10 text-primary"        },
  { name: "Chemistry",          pct: 90, icon: "science",          color: "text-emerald-600",  bar: "bg-emerald-500",    bg: "bg-emerald-50",  label: "Excellent", labelColor: "bg-emerald-50 text-emerald-700"    },
  { name: "Physics",            pct: 38, icon: "electric_bolt",    color: "text-error",        bar: "bg-error",          bg: "bg-red-50",      label: "Needs Work",labelColor: "bg-error/10 text-error"            },
  { name: "History",            pct: 55, icon: "account_balance",  color: "text-amber-600",    bar: "bg-amber-500",      bg: "bg-amber-50",    label: "Average",   labelColor: "bg-amber-50 text-amber-700"        },
  { name: "Computer Science",   pct: 48, icon: "code",             color: "text-violet-600",   bar: "bg-violet-600",     bg: "bg-violet-50",   label: "Average",   labelColor: "bg-violet-50 text-violet-700"      },
  { name: "English Arts",       pct: 61, icon: "edit_note",        color: "text-pink-600",     bar: "bg-pink-500",       bg: "bg-pink-50",     label: "Good",      labelColor: "bg-pink-50 text-pink-700"          },
];

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const studyMins = [45, 90, 30, 120, 75, 0, 60];
const maxMins = 120;

const recentTests = [
  { subject: "Chemistry",   topic: "Periodic Table",      score: 92, date: "Apr 22", icon: "science",         color: "text-emerald-600", bg: "bg-emerald-50" },
  { subject: "Mathematics", topic: "Quadratic Equations", score: 78, date: "Apr 20", icon: "calculate",       color: "text-primary",     bg: "bg-indigo-50"  },
  { subject: "Physics",     topic: "Newton's Laws",       score: 54, date: "Apr 18", icon: "electric_bolt",   color: "text-error",       bg: "bg-red-50"     },
];

const scoreColor = (s: number) =>
  s >= 80 ? "text-emerald-600" : s >= 60 ? "text-amber-600" : "text-error";

export default function ProgressPage() {
  const avg = Math.round(subjects.reduce((a, s) => a + s.pct, 0) / subjects.length);
  const totalMins = studyMins.reduce((a, m) => a + m, 0);
  const hours = Math.floor(totalMins / 60);
  const mins  = totalMins % 60;

  return (
    <div className="min-h-dvh bg-background">
      <Sidebar />
      <TopBar title="Progress" />

      <main className="md:pl-72 pt-16 pb-24 md:pb-10">
        <div className="max-w-[1100px] mx-auto px-5 py-8">

          {/* Page heading */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold font-jakarta text-on-background">Progress & Analytics</h1>
            <p className="text-sm font-lexend text-on-surface-variant mt-1">Track your mastery and study habits this week.</p>
          </div>

          {/* Stats strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Overall Mastery",   value: `${avg}%`,       icon: "trending_up",          color: "text-primary",     bg: "bg-indigo-50"  },
              { label: "Study This Week",   value: `${hours}h ${mins}m`, icon: "schedule",        color: "text-secondary",   bg: "bg-violet-50"  },
              { label: "Tests Completed",   value: "12",            icon: "quiz",                 color: "text-emerald-600", bg: "bg-emerald-50" },
              { label: "Day Streak",         value: "5 🔥",          icon: "local_fire_department",color: "text-orange-500",  bg: "bg-orange-50"  },
            ].map((s) => (
              <div key={s.label} className="bg-white p-5 rounded-2xl border border-slate-100 tinted-shadow">
                <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center mb-3`}>
                  <span className={`material-symbols-outlined ${s.color} text-[20px]`}>{s.icon}</span>
                </div>
                <p className="text-xl font-bold font-jakarta text-on-surface">{s.value}</p>
                <p className="text-xs font-lexend text-on-surface-variant mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">

            {/* Weekly study bar chart — 7 cols */}
            <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-100 tinted-shadow">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-base font-bold font-jakarta text-on-surface">Study Time This Week</h3>
                  <p className="text-xs font-lexend text-on-surface-variant mt-0.5">Daily minutes of focused study</p>
                </div>
                <span className="text-xs font-bold font-lexend text-primary bg-indigo-50 px-3 py-1.5 rounded-full">
                  {hours}h {mins}m total
                </span>
              </div>
              <div className="flex items-end justify-between gap-2 h-32">
                {weekDays.map((day, i) => {
                  const pct = studyMins[i] / maxMins;
                  const today = i === 4;
                  return (
                    <div key={day} className="flex-1 flex flex-col items-center gap-2">
                      <div className="w-full flex flex-col items-center justify-end h-24 relative">
                        {studyMins[i] > 0 ? (
                          <div
                            className={`w-full rounded-t-xl ${today ? "btn-gradient shimmer" : "bg-primary/20"} transition-all`}
                            style={{ height: `${pct * 100}%` }}
                          />
                        ) : (
                          <div className="w-full h-2 rounded-full bg-slate-100" />
                        )}
                      </div>
                      <span className={`text-[10px] font-semibold font-lexend ${today ? "text-primary" : "text-on-surface-variant"}`}>
                        {day}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Subject mastery — 5 cols */}
            <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-100 tinted-shadow">
              <h3 className="text-base font-bold font-jakarta text-on-surface mb-5">Subject Mastery</h3>
              <div className="flex flex-col gap-4">
                {subjects.map((s) => (
                  <div key={s.name}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className={`material-symbols-outlined ${s.color} text-[16px]`}>{s.icon}</span>
                        <span className="text-xs font-semibold font-lexend text-on-surface">{s.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-bold font-lexend px-2 py-0.5 rounded-full ${s.labelColor}`}>{s.label}</span>
                        <span className="text-xs font-bold font-lexend text-on-surface-variant">{s.pct}%</span>
                      </div>
                    </div>
                    <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full ${s.bar} rounded-full transition-all`} style={{ width: `${s.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent tests — 7 cols */}
            <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-100 tinted-shadow">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-base font-bold font-jakarta text-on-surface">Recent Tests</h3>
                <span className="text-xs font-semibold font-lexend text-primary cursor-pointer hover:underline">View all</span>
              </div>
              <div className="flex flex-col gap-3">
                {recentTests.map((t) => (
                  <div key={t.topic} className="flex items-center gap-4 p-4 bg-surface-container-low rounded-2xl hover:bg-surface-container transition-colors cursor-pointer">
                    <div className={`w-11 h-11 rounded-xl ${t.bg} flex items-center justify-center flex-shrink-0`}>
                      <span className={`material-symbols-outlined ${t.color} text-[20px]`}>{t.icon}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold font-lexend text-on-surface">{t.topic}</p>
                      <p className="text-xs font-lexend text-on-surface-variant">{t.subject} · {t.date}</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-xl font-bold font-jakarta ${scoreColor(t.score)}`}>{t.score}%</p>
                      <p className="text-[10px] font-lexend text-on-surface-variant">Score</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Coach insight — 5 cols */}
            <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-100 tinted-shadow flex flex-col gap-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-11 h-11 rounded-full bg-secondary-container flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-white icon-filled text-[20px]">smart_toy</span>
                </div>
                <div>
                  <p className="text-sm font-semibold font-lexend text-secondary">Coach Analysis</p>
                  <p className="text-xs font-lexend text-on-surface-variant">Personalized insight</p>
                </div>
              </div>
              <div className="coach-bubble bg-secondary-fixed/40 p-4 rounded-2xl border border-secondary/10">
                <p className="text-sm font-lexend text-on-surface leading-relaxed">
                  Great job in <strong>Chemistry</strong> this week! Your weakest area right now is <strong>Physics</strong> — I recommend 2 extra practice sessions before your upcoming test on May 2nd.
                </p>
              </div>
              <div className="flex flex-col gap-2 mt-1">
                <div className="flex justify-between text-xs font-lexend">
                  <span className="text-on-surface-variant">Weekly goal</span>
                  <span className="font-semibold text-on-surface">{totalMins} / 600 mins</span>
                </div>
                <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full btn-gradient rounded-full shimmer"
                    style={{ width: `${Math.min((totalMins / 600) * 100, 100)}%` }}
                  />
                </div>
                <p className="text-[10px] font-lexend text-on-surface-variant text-right">{Math.round((totalMins / 600) * 100)}% of weekly goal</p>
              </div>
              <button className="squishy w-full py-3 btn-gradient text-white font-semibold font-lexend text-sm rounded-xl flex items-center justify-center gap-2 mt-1">
                <span className="material-symbols-outlined text-[18px]">quiz</span>
                Take Practice Test
              </button>
            </div>

          </div>
        </div>
      </main>

      <MobileNav />
    </div>
  );
}
