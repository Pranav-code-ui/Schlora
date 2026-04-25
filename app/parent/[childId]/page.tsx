import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import MobileNav from "@/components/MobileNav";
import Link from "next/link";

const child = {
  id: "c1", name: "Alex Johnson", grade: 9, board: "CBSE",
  todayTasks: { completed: 3, total: 5 },
  streak: 5, xp: 340, level: 4,
  lastActive: "2 hours ago",
};

const weeklyStudy = [45, 90, 30, 120, 75, 0, 60];
const weekLabels  = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const maxMins = 120;

const subjects = [
  { name: "Chemistry",   pct: 90, bar: "bg-emerald-500" },
  { name: "Mathematics", pct: 72, bar: "bg-primary"     },
  { name: "History",     pct: 55, bar: "bg-amber-500"   },
  { name: "Physics",     pct: 38, bar: "bg-error"       },
];

const recentTests = [
  { subject: "Chemistry",   topic: "Periodic Table",      score: 92, total: 100, date: "Apr 22" },
  { subject: "Mathematics", topic: "Quadratic Equations", score: 78, total: 100, date: "Apr 20" },
  { subject: "Physics",     topic: "Newton's Laws",       score: 54, total: 100, date: "Apr 18" },
];

export default function ChildDetailPage() {
  const taskPct = Math.round((child.todayTasks.completed / child.todayTasks.total) * 100);

  return (
    <div className="min-h-dvh bg-background">
      <Sidebar />
      <TopBar title={child.name} />

      <main className="md:pl-72 pt-16 pb-24 md:pb-10">
        <div className="max-w-[1100px] mx-auto px-5 py-8">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-6">
            <Link href="/parent" className="text-sm font-lexend text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">arrow_back</span>
              Parent Dashboard
            </Link>
            <span className="text-outline">/</span>
            <span className="text-sm font-semibold font-lexend text-on-surface">{child.name}</span>
          </div>

          {/* Stats strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Task Completion", value: `${taskPct}%`,    icon: "task_alt",              color: "text-primary"     },
              { label: "Streak",          value: `${child.streak} days`, icon: "local_fire_department", color: "text-orange-500" },
              { label: "XP Earned",       value: `${child.xp} XP`, icon: "stars",                 color: "text-secondary"   },
              { label: "Level",           value: `Level ${child.level}`,icon: "military_tech",     color: "text-emerald-600" },
            ].map((s) => (
              <div key={s.label} className="bg-white p-5 rounded-2xl border border-slate-100 tinted-shadow">
                <span className={`material-symbols-outlined ${s.color} text-[22px] icon-filled mb-2 block`}>{s.icon}</span>
                <p className="text-xl font-bold font-jakarta text-on-surface">{s.value}</p>
                <p className="text-xs font-lexend text-on-surface-variant mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">

            {/* Weekly study bar — 7 cols */}
            <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-100 tinted-shadow">
              <h3 className="text-base font-bold font-jakarta text-on-surface mb-5">Study Time This Week</h3>
              <div className="flex items-end justify-between gap-2 h-28">
                {weekLabels.map((day, i) => (
                  <div key={day} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full flex items-end justify-center h-20">
                      {weeklyStudy[i] > 0 ? (
                        <div
                          className={`w-full rounded-t-xl ${i === 4 ? "btn-gradient shimmer" : "bg-primary/20"}`}
                          style={{ height: `${(weeklyStudy[i] / maxMins) * 100}%` }}
                        />
                      ) : (
                        <div className="w-full h-2 rounded-full bg-slate-100" />
                      )}
                    </div>
                    <span className={`text-[10px] font-semibold font-lexend ${i === 4 ? "text-primary" : "text-on-surface-variant"}`}>{day}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Subject mastery — 5 cols */}
            <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-100 tinted-shadow">
              <h3 className="text-base font-bold font-jakarta text-on-surface mb-5">Subject Mastery</h3>
              <div className="flex flex-col gap-4">
                {subjects.map((s) => (
                  <div key={s.name}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm font-semibold font-lexend text-on-surface">{s.name}</span>
                      <span className="text-xs font-bold font-lexend text-on-surface-variant">{s.pct}%</span>
                    </div>
                    <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full ${s.bar} rounded-full`} style={{ width: `${s.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent tests full width */}
            <div className="lg:col-span-12 bg-white p-6 rounded-3xl border border-slate-100 tinted-shadow">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-base font-bold font-jakarta text-on-surface">Recent Tests</h3>
                <button className="squishy flex items-center gap-2 px-4 py-2 btn-gradient text-white font-semibold font-lexend text-sm rounded-xl">
                  <span className="material-symbols-outlined text-[16px]">add</span>
                  Assign Test
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {recentTests.map((t) => {
                  const pct = Math.round((t.score / t.total) * 100);
                  return (
                    <div key={t.topic} className="p-4 bg-surface-container-low rounded-2xl">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold font-lexend text-on-surface-variant uppercase tracking-wider">{t.subject}</span>
                        <span className="text-xs font-lexend text-outline">{t.date}</span>
                      </div>
                      <p className="text-sm font-semibold font-lexend text-on-surface mb-3">{t.topic}</p>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-2 bg-white rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${pct >= 80 ? "bg-emerald-500" : pct >= 60 ? "bg-amber-500" : "bg-error"}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className={`text-sm font-bold font-jakarta ${pct >= 80 ? "text-emerald-600" : pct >= 60 ? "text-amber-600" : "text-error"}`}>
                          {pct}%
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </main>

      <MobileNav />
    </div>
  );
}
