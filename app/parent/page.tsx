import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import MobileNav from "@/components/MobileNav";
import Link from "next/link";

const children = [
  {
    id: "c1", name: "Alex Johnson", grade: 9, board: "CBSE",
    todayTasks: { completed: 3, total: 5 },
    streak: 5, xp: 340, level: 4,
    lastActive: "2 hours ago",
    recentTests: [
      { subject: "Chemistry", score: 92, date: "Apr 22" },
      { subject: "Mathematics", score: 78, date: "Apr 20" },
    ],
  },
  {
    id: "c2", name: "Sam Johnson", grade: 7, board: "CBSE",
    todayTasks: { completed: 1, total: 4 },
    streak: 2, xp: 120, level: 2,
    lastActive: "5 hours ago",
    recentTests: [
      { subject: "Science", score: 65, date: "Apr 21" },
    ],
  },
];

const scoreColor = (s: number) =>
  s >= 80 ? "text-emerald-600" : s >= 60 ? "text-amber-600" : "text-error";

export default function ParentPage() {
  return (
    <div className="min-h-dvh bg-background">
      <Sidebar />
      <TopBar title="Parent Dashboard" />

      <main className="md:pl-72 pt-16 pb-24 md:pb-10">
        <div className="max-w-[1100px] mx-auto px-5 py-8">

          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
              <h1 className="text-2xl font-bold font-jakarta text-on-background">Parent Dashboard</h1>
              <p className="text-sm font-lexend text-on-surface-variant mt-1">Real-time overview of your children's progress.</p>
            </div>
            <button className="squishy self-start px-5 py-3 bg-white border border-outline-variant text-on-surface font-semibold font-lexend text-sm rounded-full flex items-center gap-2 hover:border-primary hover:text-primary transition-all">
              <span className="material-symbols-outlined text-[18px]">person_add</span>
              Link Child
            </button>
          </div>

          {/* Child tabs */}
          <div className="flex gap-3 mb-8">
            {children.map((child, i) => (
              <button
                key={child.id}
                className={`squishy flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold font-lexend text-sm border transition-all
                  ${i === 0
                    ? "bg-primary text-white border-primary"
                    : "bg-white border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary"
                  }`}
              >
                <span className="w-6 h-6 rounded-full bg-white/20 text-[10px] font-bold flex items-center justify-center">
                  {child.name.split(" ").map((n) => n[0]).join("")}
                </span>
                {child.name.split(" ")[0]}
              </button>
            ))}
          </div>

          {/* Children cards */}
          <div className="flex flex-col gap-8">
            {children.map((child) => {
              const taskPct = Math.round((child.todayTasks.completed / child.todayTasks.total) * 100);
              return (
                <div key={child.id} className="bg-white rounded-[2rem] border border-slate-100 tinted-shadow overflow-hidden">

                  {/* Child header */}
                  <div className="p-6 border-b border-slate-50 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-primary-fixed flex items-center justify-center text-xl font-bold font-jakarta text-primary">
                        {child.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <h2 className="text-lg font-bold font-jakarta text-on-surface">{child.name}</h2>
                        <p className="text-sm font-lexend text-on-surface-variant">Grade {child.grade} · {child.board}</p>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="flex items-center gap-1 text-xs font-semibold font-lexend text-orange-500">
                            <span className="material-symbols-outlined text-[14px] icon-filled">local_fire_department</span>
                            {child.streak} day streak
                          </span>
                          <span className="flex items-center gap-1 text-xs font-semibold font-lexend text-primary">
                            <span className="material-symbols-outlined text-[14px] icon-filled">stars</span>
                            Level {child.level} · {child.xp} XP
                          </span>
                          <span className="text-xs font-lexend text-outline">
                            Active {child.lastActive}
                          </span>
                        </div>
                      </div>
                    </div>
                    <Link
                      href={`/parent/${child.id}`}
                      className="squishy flex items-center gap-2 px-4 py-2 btn-gradient text-white font-semibold font-lexend text-sm rounded-xl"
                    >
                      Full Report
                      <span className="material-symbols-outlined text-[16px]">open_in_new</span>
                    </Link>
                  </div>

                  {/* Stats grid */}
                  <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-5">

                    {/* Today's tasks */}
                    <div className="bg-surface-container-low p-5 rounded-2xl">
                      <p className="text-xs font-bold font-lexend text-on-surface-variant uppercase tracking-wider mb-3">Today's Tasks</p>
                      <div className="flex items-end justify-between mb-3">
                        <div>
                          <p className="text-3xl font-bold font-jakarta text-on-surface">{child.todayTasks.completed}</p>
                          <p className="text-xs font-lexend text-on-surface-variant">of {child.todayTasks.total} done</p>
                        </div>
                        <span className={`text-sm font-bold font-lexend px-3 py-1 rounded-full
                          ${taskPct === 100 ? "bg-emerald-50 text-emerald-700" : taskPct >= 60 ? "bg-amber-50 text-amber-700" : "bg-red-50 text-error"}`}>
                          {taskPct}%
                        </span>
                      </div>
                      <div className="h-2.5 w-full bg-white rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${taskPct === 100 ? "bg-emerald-500" : taskPct >= 60 ? "bg-amber-500" : "bg-error"}`}
                          style={{ width: `${taskPct}%` }}
                        />
                      </div>
                    </div>

                    {/* Recent tests */}
                    <div className="bg-surface-container-low p-5 rounded-2xl">
                      <div className="flex items-center justify-between mb-3">
                        <p className="text-xs font-bold font-lexend text-on-surface-variant uppercase tracking-wider">Recent Tests</p>
                        <button className="squishy flex items-center gap-1 px-3 py-1.5 bg-secondary text-white rounded-full text-[10px] font-bold font-lexend">
                          <span className="material-symbols-outlined text-[12px]">add</span>
                          Assign
                        </button>
                      </div>
                      <div className="flex flex-col gap-2">
                        {child.recentTests.map((test, i) => (
                          <div key={i} className="flex items-center justify-between py-1">
                            <span className="text-sm font-lexend text-on-surface">{test.subject}</span>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-lexend text-outline">{test.date}</span>
                              <span className={`text-sm font-bold font-jakarta ${scoreColor(test.score)}`}>{test.score}%</span>
                            </div>
                          </div>
                        ))}
                        {child.recentTests.length === 0 && (
                          <p className="text-xs font-lexend text-on-surface-variant">No tests yet</p>
                        )}
                      </div>
                    </div>

                    {/* Quick actions */}
                    <div className="bg-surface-container-low p-5 rounded-2xl">
                      <p className="text-xs font-bold font-lexend text-on-surface-variant uppercase tracking-wider mb-3">Quick Actions</p>
                      <div className="flex flex-col gap-2">
                        {[
                          { label: "Assign a Quiz",       icon: "quiz",          color: "text-primary"   },
                          { label: "View Study Sessions",  icon: "schedule",      color: "text-secondary" },
                          { label: "Send Encouragement",   icon: "favorite",      color: "text-pink-600"  },
                        ].map((action) => (
                          <button
                            key={action.label}
                            className="squishy flex items-center gap-3 p-2.5 rounded-xl hover:bg-white transition-colors text-left w-full"
                          >
                            <span className={`material-symbols-outlined ${action.color} text-[18px]`}>{action.icon}</span>
                            <span className="text-sm font-lexend text-on-surface">{action.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Add child CTA */}
          {children.length < 4 && (
            <div className="mt-6 p-6 border-2 border-dashed border-outline-variant rounded-3xl flex flex-col items-center justify-center text-center hover:border-primary transition-colors cursor-pointer group">
              <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors text-3xl mb-2">add_circle</span>
              <p className="text-sm font-semibold font-lexend text-on-surface-variant group-hover:text-primary transition-colors">
                Link another child (up to 4)
              </p>
            </div>
          )}

        </div>
      </main>

      <MobileNav />
    </div>
  );
}
