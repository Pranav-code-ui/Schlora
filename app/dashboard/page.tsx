import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import MobileNav from "@/components/MobileNav";

const subjects = [
  { name: "Physics",            pct: 42, color: "bg-error",             label: "Needs Work" },
  { name: "History",            pct: 88, color: "bg-primary-container",  label: "Excellent"  },
  { name: "English Literature", pct: 65, color: "bg-tertiary-container", label: "Average"    },
  { name: "Mathematics",        pct: 72, color: "bg-secondary-container",label: "Good"       },
];

const tasks = [
  { label: "Practice Quiz: Algebra",     done: false },
  { label: "Submit Physics Lab Report",  done: true  },
  { label: "Vocab Flashcards (Set 4)",   done: false },
  { label: "Read Chapter 12: History",   done: false },
];

const lessons = [
  { subject: "Mathematics", topic: "Quadratic Equations",  duration: "45 mins", icon: "calculate",  color: "text-primary"   },
  { subject: "Biology",     topic: "Cellular Respiration", duration: "30 mins", icon: "biotech",    color: "text-secondary" },
];

export default function DashboardPage() {
  return (
    <div className="min-h-dvh bg-background">
      <Sidebar />
      <TopBar title="Dashboard" />

      <main className="md:pl-72 pt-16 pb-24 md:pb-10">
        <div className="max-w-[1200px] mx-auto px-5 py-6">

          {/* Welcome row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
              <h2 className="text-2xl font-bold font-jakarta text-on-background">Welcome back, Alex! 👋</h2>
              <p className="text-sm font-lexend text-on-surface-variant mt-1">You&apos;ve got {lessons.length} lessons scheduled for today.</p>
            </div>
            <div className="flex items-center gap-3">
              {/* Streak badge */}
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-outline-variant tinted-shadow">
                <span className="material-symbols-outlined text-orange-500 icon-filled">local_fire_department</span>
                <span className="text-sm font-semibold font-lexend">5 Day Streak 🔥</span>
              </div>
              {/* CTA */}
              <button className="squishy px-6 py-3 btn-gradient text-white font-semibold font-lexend text-sm rounded-full flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] icon-filled">play_circle</span>
                Start Studying
              </button>
            </div>
          </div>

          {/* Bento grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">

            {/* Daily Study Plan — 8 cols */}
            <div className="md:col-span-8 bg-white p-6 rounded-[2rem] border border-outline-variant tinted-shadow flex flex-col relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full -mr-16 -mt-16 pointer-events-none" />
              <div className="flex items-center gap-2 mb-5">
                <div className="bg-primary-container rounded-lg p-1.5">
                  <span className="material-symbols-outlined text-white text-[18px]">event_note</span>
                </div>
                <h3 className="text-lg font-bold font-jakarta text-on-surface">Daily Study Plan</h3>
              </div>

              <div className="flex flex-col gap-3 mb-6">
                {lessons.map((l) => (
                  <div
                    key={l.topic}
                    className="p-4 bg-surface-container-low rounded-2xl flex items-center justify-between border border-transparent hover:border-primary transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center shadow-sm">
                        <span className={`material-symbols-outlined ${l.color}`}>{l.icon}</span>
                      </div>
                      <div>
                        <p className="text-sm font-semibold font-lexend text-on-surface">{l.topic}</p>
                        <p className="text-xs font-lexend text-on-surface-variant">{l.subject} · {l.duration}</p>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-primary">chevron_right</span>
                  </div>
                ))}
              </div>

              <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex -space-x-2">
                  <div className="w-7 h-7 rounded-full border-2 border-white bg-primary-fixed flex items-center justify-center text-[10px] font-bold text-primary">AJ</div>
                  <div className="w-7 h-7 rounded-full border-2 border-white bg-secondary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-xs icon-filled">smart_toy</span>
                  </div>
                </div>
                <p className="text-xs font-lexend text-on-surface-variant italic">&quot;You&apos;re almost halfway through your weekly goal!&quot;</p>
              </div>
            </div>

            {/* Today's Tasks — 4 cols */}
            <div className="md:col-span-4 bg-white p-6 rounded-[2rem] border border-outline-variant tinted-shadow">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-lg font-bold font-jakarta text-on-surface">Today&apos;s Tasks</h3>
                <span className="text-primary text-xs font-semibold font-lexend cursor-pointer hover:underline">View all</span>
              </div>
              <div className="flex flex-col gap-2">
                {tasks.map((t) => (
                  <label key={t.label} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked={t.done}
                      className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary/20 accent-[#4648d4]"
                    />
                    <span className={`text-sm font-lexend ${t.done ? "line-through text-on-surface-variant" : "text-on-surface"}`}>
                      {t.label}
                    </span>
                  </label>
                ))}
              </div>
              <button className="w-full mt-5 py-3 rounded-xl border-2 border-dashed border-outline-variant text-on-surface-variant font-semibold font-lexend text-sm hover:border-primary hover:text-primary transition-all flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-[18px]">add</span>
                Add Task
              </button>
            </div>

            {/* AI Coach Bubble — 4 cols */}
            <div className="md:col-span-4 bg-white p-6 rounded-[2rem] border border-outline-variant tinted-shadow flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-full bg-secondary-container flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-white icon-filled">smart_toy</span>
                </div>
                <div className="coach-bubble coach-bubble-tail bg-white p-4 rounded-2xl border border-secondary/20 shadow-sm relative">
                  <p className="text-sm font-lexend text-on-surface leading-relaxed">
                    Hey Alex! You&apos;ve been struggling with <strong>Organic Chemistry</strong>. Ready for a quick 5-min refresher?
                  </p>
                </div>
              </div>
              <div className="flex gap-2 pl-14">
                <button className="squishy px-4 py-2 bg-secondary text-white rounded-full text-xs font-semibold font-lexend hover:brightness-110 transition-all">
                  Yes, let&apos;s go!
                </button>
                <button className="squishy px-4 py-2 border border-secondary text-secondary rounded-full text-xs font-semibold font-lexend hover:bg-secondary/5 transition-all">
                  Maybe later
                </button>
              </div>
            </div>

            {/* Subject Proficiency — 8 cols */}
            <div className="md:col-span-8 bg-white p-6 rounded-[2rem] border border-outline-variant tinted-shadow">
              <h3 className="text-lg font-bold font-jakarta text-on-surface mb-5">Subject Proficiency</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {subjects.map((s) => (
                  <div key={s.name}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm font-semibold font-lexend text-on-surface">{s.name}</span>
                      <span className="text-xs font-bold font-lexend text-on-surface-variant">{s.pct}%</span>
                    </div>
                    <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${s.color} rounded-full shimmer`}
                        style={{ width: `${s.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </main>

      <MobileNav />
    </div>
  );
}
