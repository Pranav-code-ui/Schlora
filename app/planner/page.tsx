import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import MobileNav from "@/components/MobileNav";

const weekDays = [
  { short: "Mon", date: "21", active: false },
  { short: "Tue", date: "22", active: false },
  { short: "Wed", date: "23", active: false },
  { short: "Thu", date: "24", active: false },
  { short: "Fri", date: "25", active: true  },
  { short: "Sat", date: "26", active: false },
  { short: "Sun", date: "27", active: false },
];

type Event = {
  time: string; duration: string; subject: string; topic: string;
  icon: string; color: string; bg: string; bar: string; type: "lesson" | "test" | "task";
};

const schedule: Record<string, Event[]> = {
  "8:00 AM":  [{ time: "8:00 AM",  duration: "45 min", subject: "Mathematics",   topic: "Quadratic Equations",      icon: "calculate",       color: "text-primary",      bg: "bg-indigo-50",   bar: "bg-primary",      type: "lesson" }],
  "10:00 AM": [{ time: "10:00 AM", duration: "30 min", subject: "Biology",       topic: "Cellular Respiration",     icon: "biotech",         color: "text-secondary",    bg: "bg-violet-50",   bar: "bg-secondary",    type: "lesson" }],
  "1:00 PM":  [{ time: "1:00 PM",  duration: "60 min", subject: "Chemistry",     topic: "Mid-term Test",            icon: "quiz",            color: "text-emerald-600",  bg: "bg-emerald-50",  bar: "bg-emerald-500",  type: "test"   }],
  "4:00 PM":  [{ time: "4:00 PM",  duration: "20 min", subject: "English",       topic: "Vocab Flashcards – Set 4", icon: "edit_note",       color: "text-pink-600",     bg: "bg-pink-50",     bar: "bg-pink-500",     type: "task"   }],
  "7:00 PM":  [{ time: "7:00 PM",  duration: "45 min", subject: "Computer Sci.", topic: "Python Loops Exercise",    icon: "code",            color: "text-blue-600",     bg: "bg-blue-50",     bar: "bg-blue-500",     type: "lesson" }],
};

const typeBadge: Record<string, string> = {
  lesson: "bg-indigo-50 text-primary",
  test:   "bg-error/10 text-error",
  task:   "bg-amber-50 text-amber-700",
};

const upcomingTests = [
  { subject: "Chemistry",   topic: "Mid-term",          date: "Today",  icon: "science",       color: "text-emerald-600", urgent: true  },
  { subject: "Physics",     topic: "Newton's Laws",     date: "May 2",  icon: "electric_bolt", color: "text-error",       urgent: false },
  { subject: "Mathematics", topic: "Algebra Unit Test", date: "May 5",  icon: "calculate",     color: "text-primary",     urgent: false },
];

export default function PlannerPage() {
  return (
    <div className="min-h-dvh bg-background">
      <Sidebar />
      <TopBar title="Planner" />

      <main className="md:pl-72 pt-16 pb-24 md:pb-10">
        <div className="max-w-[1000px] mx-auto px-5 py-8">

          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
              <h1 className="text-2xl font-bold font-jakarta text-on-background">Weekly Planner</h1>
              <p className="text-sm font-lexend text-on-surface-variant mt-1">April 21–27, 2025</p>
            </div>
            <div className="flex gap-2">
              <button className="squishy px-4 py-2 bg-white border border-outline-variant text-on-surface-variant rounded-full font-semibold font-lexend text-sm hover:border-primary hover:text-primary transition-all flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px]">chevron_left</span>
                Prev
              </button>
              <button className="squishy px-4 py-2 btn-gradient text-white rounded-full font-semibold font-lexend text-sm flex items-center gap-1.5">
                Today
              </button>
              <button className="squishy px-4 py-2 bg-white border border-outline-variant text-on-surface-variant rounded-full font-semibold font-lexend text-sm hover:border-primary hover:text-primary transition-all flex items-center gap-2">
                Next
                <span className="material-symbols-outlined text-[16px]">chevron_right</span>
              </button>
            </div>
          </div>

          {/* Week strip */}
          <div className="flex gap-2 mb-8 overflow-x-auto no-scrollbar pb-1">
            {weekDays.map((d) => (
              <button
                key={d.date}
                className={`squishy flex-shrink-0 flex flex-col items-center px-4 py-3 rounded-2xl transition-all font-lexend
                  ${d.active
                    ? "btn-gradient text-white shadow-lg shadow-indigo-200"
                    : "bg-white border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary"
                  }`}
              >
                <span className="text-[10px] font-semibold uppercase tracking-wider">{d.short}</span>
                <span className="text-xl font-bold font-jakarta mt-0.5">{d.date}</span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">

            {/* Timeline — 8 cols */}
            <div className="lg:col-span-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold font-jakarta text-on-surface">Friday, Apr 25</h2>
                <button className="squishy flex items-center gap-1.5 px-4 py-2 btn-gradient text-white rounded-full font-semibold font-lexend text-xs">
                  <span className="material-symbols-outlined text-[14px]">add</span>
                  Add Session
                </button>
              </div>

              <div className="flex flex-col gap-4">
                {Object.entries(schedule).map(([time, events]) =>
                  events.map((ev) => (
                    <div key={ev.topic} className="flex gap-4 items-start group cursor-pointer">
                      {/* Time label */}
                      <div className="w-20 flex-shrink-0 text-right">
                        <span className="text-xs font-semibold font-lexend text-on-surface-variant">{time}</span>
                      </div>

                      {/* Dot + line */}
                      <div className="flex flex-col items-center pt-1">
                        <div className={`w-3 h-3 rounded-full flex-shrink-0 ${ev.bar}`} />
                        <div className="w-0.5 flex-1 bg-slate-100 mt-1" style={{ minHeight: "40px" }} />
                      </div>

                      {/* Card */}
                      <div className={`flex-1 p-4 bg-white rounded-2xl border border-slate-100 tinted-shadow flex items-center gap-4 hover:shadow-md group-hover:border-primary/30 transition-all`}>
                        <div className={`w-11 h-11 rounded-xl ${ev.bg} flex items-center justify-center flex-shrink-0`}>
                          <span className={`material-symbols-outlined ${ev.color} text-[20px]`}>{ev.icon}</span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-0.5">
                            <p className="text-sm font-semibold font-lexend text-on-surface">{ev.topic}</p>
                            <span className={`text-[10px] font-bold font-lexend px-2 py-0.5 rounded-full capitalize ${typeBadge[ev.type]}`}>
                              {ev.type}
                            </span>
                          </div>
                          <p className="text-xs font-lexend text-on-surface-variant">{ev.subject} · {ev.duration}</p>
                        </div>
                        <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors text-[20px]">
                          chevron_right
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Sidebar panel — 4 cols */}
            <div className="lg:col-span-4 flex flex-col gap-5">

              {/* Upcoming tests */}
              <div className="bg-white p-5 rounded-3xl border border-slate-100 tinted-shadow">
                <h3 className="text-sm font-bold font-jakarta text-on-surface mb-4">Upcoming Tests</h3>
                <div className="flex flex-col gap-3">
                  {upcomingTests.map((t) => (
                    <div key={t.topic} className={`p-3 rounded-xl flex items-center gap-3 ${t.urgent ? "bg-error/5 border border-error/20" : "bg-surface-container-low"}`}>
                      <span className={`material-symbols-outlined ${t.color} text-[20px]`}>{t.icon}</span>
                      <div className="flex-1">
                        <p className="text-xs font-semibold font-lexend text-on-surface">{t.subject} — {t.topic}</p>
                        <p className={`text-[10px] font-lexend ${t.urgent ? "text-error font-semibold" : "text-on-surface-variant"}`}>
                          {t.date}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Coach tip */}
              <div className="coach-bubble bg-white p-5 rounded-3xl tinted-shadow border border-slate-100 flex gap-3 items-start">
                <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-white text-[18px] icon-filled">smart_toy</span>
                </div>
                <div>
                  <p className="text-xs font-semibold font-lexend text-secondary mb-1">Coach Tip</p>
                  <p className="text-xs font-lexend text-on-surface-variant leading-relaxed">
                    You have a Chemistry test <strong className="text-on-surface">today</strong>! Review your Periodic Table notes before 1 PM.
                  </p>
                </div>
              </div>

              {/* Quick add */}
              <div className="bg-white p-5 rounded-3xl border border-slate-100 tinted-shadow">
                <h3 className="text-sm font-bold font-jakarta text-on-surface mb-3">Quick Add</h3>
                <div className="flex flex-col gap-2">
                  {[
                    { label: "Add Study Session",  icon: "add_circle",  color: "text-primary"     },
                    { label: "Schedule a Test",    icon: "quiz",        color: "text-error"       },
                    { label: "Add a Reminder",     icon: "alarm_add",   color: "text-amber-600"   },
                  ].map((item) => (
                    <button
                      key={item.label}
                      className="squishy flex items-center gap-3 p-3 rounded-xl hover:bg-surface-container-low transition-colors text-left w-full"
                    >
                      <span className={`material-symbols-outlined ${item.color} text-[20px]`}>{item.icon}</span>
                      <span className="text-sm font-lexend text-on-surface">{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>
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
