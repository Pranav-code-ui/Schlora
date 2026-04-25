import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import MobileNav from "@/components/MobileNav";

const categories = ["All", "Today", "Overdue", "Upcoming", "Completed"];

const tasks = [
  {
    id: 1, label: "Practice Quiz: Algebra Basics", subject: "Mathematics",
    icon: "calculate", color: "text-primary", bg: "bg-indigo-50",
    due: "Today · 4:00 PM", priority: "high", done: false, carryOver: false,
  },
  {
    id: 2, label: "Read Chapter 12: Ancient Civilizations", subject: "History",
    icon: "account_balance", color: "text-amber-600", bg: "bg-amber-50",
    due: "Today · 6:00 PM", priority: "medium", done: false, carryOver: true,
  },
  {
    id: 3, label: "Submit Physics Lab Report", subject: "Physics",
    icon: "science", color: "text-emerald-600", bg: "bg-emerald-50",
    due: "Yesterday", priority: "high", done: true, carryOver: false,
  },
  {
    id: 4, label: "Vocab Flashcards – Set 4", subject: "English",
    icon: "edit_note", color: "text-pink-600", bg: "bg-pink-50",
    due: "Tomorrow · 10:00 AM", priority: "low", done: false, carryOver: false,
  },
  {
    id: 5, label: "Watch: Periodic Table Lecture", subject: "Chemistry",
    icon: "play_circle", color: "text-violet-600", bg: "bg-violet-50",
    due: "Today · 8:00 PM", priority: "medium", done: false, carryOver: false,
  },
  {
    id: 6, label: "Python Exercise: Loops & Functions", subject: "Computer Science",
    icon: "code", color: "text-blue-600", bg: "bg-blue-50",
    due: "Tomorrow", priority: "low", done: false, carryOver: false,
  },
];

const priorityStyles: Record<string, string> = {
  high:   "bg-error/10 text-error",
  medium: "bg-amber-50 text-amber-700",
  low:    "bg-emerald-50 text-emerald-700",
};

export default function TasksPage() {
  const pending   = tasks.filter((t) => !t.done).length;
  const completed = tasks.filter((t) =>  t.done).length;
  const carryOver = tasks.filter((t) => t.carryOver).length;

  return (
    <div className="min-h-dvh bg-background">
      <Sidebar />
      <TopBar title="Tasks" />

      <main className="md:pl-72 pt-16 pb-24 md:pb-10">
        <div className="max-w-[900px] mx-auto px-5 py-8">

          {/* Header row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
              <h1 className="text-2xl font-bold font-jakarta text-on-background">Study Tasks</h1>
              <p className="text-sm font-lexend text-on-surface-variant mt-1">
                {pending} pending · {completed} completed · {carryOver} carried over
              </p>
            </div>
            <button className="squishy self-start px-5 py-3 btn-gradient text-white font-semibold font-lexend text-sm rounded-full flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">add</span>
              New Task
            </button>
          </div>

          {/* Summary cards */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            {[
              { label: "Pending",    value: pending,   icon: "pending_actions", color: "text-primary",        bg: "bg-indigo-50"  },
              { label: "Completed",  value: completed, icon: "task_alt",         color: "text-emerald-600",    bg: "bg-emerald-50" },
              { label: "Carry-over", value: carryOver, icon: "history",          color: "text-amber-600",      bg: "bg-amber-50"   },
            ].map((s) => (
              <div key={s.label} className="bg-white p-4 rounded-2xl border border-slate-100 tinted-shadow flex flex-col items-center gap-2 text-center">
                <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center`}>
                  <span className={`material-symbols-outlined ${s.color} text-[20px]`}>{s.icon}</span>
                </div>
                <p className="text-2xl font-bold font-jakarta text-on-surface">{s.value}</p>
                <p className="text-xs font-lexend text-on-surface-variant">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Carry-over banner */}
          {carryOver > 0 && (
            <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-center gap-3">
              <span className="material-symbols-outlined text-amber-600 text-[22px]">history</span>
              <div className="flex-1">
                <p className="text-sm font-semibold font-lexend text-amber-800">
                  {carryOver} task{carryOver > 1 ? "s" : ""} carried over from yesterday
                </p>
                <p className="text-xs font-lexend text-amber-700 mt-0.5">
                  Coach Alex moved them to today's list automatically.
                </p>
              </div>
              <button className="text-xs font-semibold font-lexend text-amber-700 hover:text-amber-900 underline whitespace-nowrap">
                Review
              </button>
            </div>
          )}

          {/* Filter pills */}
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-3 mb-6">
            {categories.map((c, i) => (
              <button
                key={c}
                className={`squishy flex-shrink-0 px-5 py-2 rounded-full font-semibold font-lexend text-sm transition-all
                  ${i === 0
                    ? "bg-primary text-white shadow-md shadow-indigo-100"
                    : "bg-white border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary"
                  }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Task list */}
          <div className="flex flex-col gap-3">
            {tasks.map((t) => (
              <div
                key={t.id}
                className={`bg-white p-4 rounded-2xl border tinted-shadow flex items-center gap-4 group cursor-pointer transition-all hover:shadow-md
                  ${t.done ? "border-slate-100 opacity-60" : "border-slate-100 hover:border-primary/30"}`}
              >
                {/* Checkbox */}
                <input
                  type="checkbox"
                  defaultChecked={t.done}
                  className="w-5 h-5 flex-shrink-0 rounded border-outline-variant accent-[#4648d4] cursor-pointer"
                />

                {/* Subject icon */}
                <div className={`w-10 h-10 rounded-xl ${t.bg} flex items-center justify-center flex-shrink-0`}>
                  <span className={`material-symbols-outlined ${t.color} text-[20px]`}>{t.icon}</span>
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-semibold font-lexend text-on-surface truncate ${t.done ? "line-through text-on-surface-variant" : ""}`}>
                    {t.label}
                  </p>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <span className="text-xs font-lexend text-on-surface-variant">{t.subject}</span>
                    <span className="text-outline text-xs">·</span>
                    <span className="text-xs font-lexend text-outline">{t.due}</span>
                    {t.carryOver && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold font-lexend text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                        <span className="material-symbols-outlined text-[12px]">history</span>
                        Carry-over
                      </span>
                    )}
                  </div>
                </div>

                {/* Priority + chevron */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className={`text-[10px] font-bold font-lexend px-2.5 py-1 rounded-full capitalize ${priorityStyles[t.priority]}`}>
                    {t.priority}
                  </span>
                  <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors text-[20px]">
                    chevron_right
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Coach suggestion */}
          <div className="mt-8 coach-bubble bg-white p-5 rounded-2xl tinted-shadow border border-slate-100 flex gap-4 items-start">
            <div className="w-11 h-11 rounded-full bg-secondary-fixed flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-secondary text-[20px] icon-filled">smart_toy</span>
            </div>
            <div>
              <p className="text-sm font-semibold font-lexend text-secondary mb-1">Coach Suggests</p>
              <p className="text-sm font-lexend text-on-surface-variant leading-relaxed">
                Start with <strong className="text-on-surface">Practice Quiz: Algebra</strong> — it's due first and will take only 20 minutes!
              </p>
            </div>
          </div>

        </div>
      </main>

      {/* Mobile FAB */}
      <button className="md:hidden fixed bottom-24 right-6 w-14 h-14 btn-gradient rounded-full shadow-xl flex items-center justify-center text-white squishy z-50">
        <span className="material-symbols-outlined">add</span>
      </button>

      <MobileNav />
    </div>
  );
}
