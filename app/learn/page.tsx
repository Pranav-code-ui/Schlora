import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import MobileNav from "@/components/MobileNav";

const filters = ["Recommended", "Math", "Science", "History", "English", "Coding"];

const topics = [
  {
    subject: "Mathematics",     topic: "Algebra Basics",        icon: "calculate",     color: "text-primary",   bg: "bg-indigo-50",  bar: "bg-primary",    pct: 65, lessons: "12/18",
  },
  {
    subject: "Natural Science",  topic: "The Water Cycle",       icon: "water_drop",    color: "text-blue-500",  bg: "bg-blue-50",    bar: "bg-blue-500",   pct: 20, lessons: "2/10",
  },
  {
    subject: "History",          topic: "Ancient Civilizations", icon: "account_balance",color: "text-amber-600", bg: "bg-amber-50",   bar: "bg-amber-500",  pct: 0,  lessons: "0/15",
  },
  {
    subject: "Chemistry",        topic: "The Periodic Table",    icon: "science",       color: "text-emerald-600",bg: "bg-emerald-50", bar: "bg-emerald-500",pct: 90, lessons: "22/25",
  },
  {
    subject: "Computer Science", topic: "Python Foundations",    icon: "code",          color: "text-violet-600", bg: "bg-violet-50",  bar: "bg-violet-600", pct: 45, lessons: "9/20",
  },
  {
    subject: "English Arts",     topic: "Creative Writing",      icon: "edit_note",     color: "text-pink-600",   bg: "bg-pink-50",    bar: "bg-pink-600",   pct: 10, lessons: "1/10",
  },
];

export default function LearnPage() {
  return (
    <div className="min-h-dvh bg-background">
      <Sidebar />
      <TopBar title="Learn" />

      <main className="md:pl-72 pt-16 pb-24 md:pb-10">
        <div className="max-w-[1200px] mx-auto px-5 py-8">

          {/* Hero */}
          <section className="mb-10 text-center max-w-2xl mx-auto">
            <h1 className="text-4xl font-bold font-jakarta text-on-background mb-3">Expand Your Horizons</h1>
            <p className="font-lexend text-sm text-on-surface-variant mb-6">Your personalized learning path adapts to your pace and goals.</p>
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors text-[20px]">
                search
              </span>
              <input
                type="text"
                placeholder="What do you want to learn?"
                className="w-full h-14 pl-12 pr-4 bg-surface-container-low border-2 border-transparent focus:border-primary focus:bg-white rounded-2xl font-lexend text-sm outline-none transition-all"
              />
            </div>
          </section>

          {/* Filter pills */}
          <section className="mb-8 overflow-x-auto no-scrollbar">
            <div className="flex gap-3 pb-2">
              {filters.map((f, i) => (
                <button
                  key={f}
                  className={`squishy px-5 py-2.5 rounded-full font-semibold font-lexend text-sm flex items-center gap-2 transition-all whitespace-nowrap
                    ${i === 0
                      ? "bg-primary text-white shadow-lg shadow-indigo-100"
                      : "bg-white border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary"
                    }`}
                >
                  {i === 0 && <span className="material-symbols-outlined text-[16px]">auto_awesome</span>}
                  {f}
                </button>
              ))}
            </div>
          </section>

          {/* Coach insight */}
          <section className="mb-8">
            <div className="coach-bubble bg-white p-5 rounded-2xl tinted-shadow border border-slate-100 flex gap-4 items-start">
              <div className="w-11 h-11 rounded-full bg-secondary-fixed flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-secondary text-[20px] icon-filled">smart_toy</span>
              </div>
              <div>
                <p className="text-sm font-semibold font-lexend text-secondary mb-1">Coach Insight</p>
                <p className="text-sm font-lexend text-on-surface-variant leading-relaxed">
                  Based on your recent tests, you&apos;re excelling at Science! Why not explore{" "}
                  <strong className="text-on-surface">The Water Cycle</strong> to keep the momentum going?
                </p>
              </div>
            </div>
          </section>

          {/* Topic grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {topics.map((t) => (
              <div
                key={t.topic}
                className="squishy bg-white p-6 rounded-3xl tinted-shadow border border-slate-100 flex flex-col hover:-translate-y-1 transition-all duration-200 group cursor-pointer"
              >
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl ${t.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-200`}>
                  <span className={`material-symbols-outlined ${t.color} text-3xl`}>{t.icon}</span>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <span className={`text-xs font-bold font-lexend ${t.color} uppercase tracking-wider mb-2 block`}>
                    {t.subject}
                  </span>
                  <h3 className="text-base font-bold font-jakarta text-on-surface mb-2">{t.topic}</h3>
                  <p className="text-xs font-lexend text-on-surface-variant mb-5 leading-relaxed">
                    {t.pct === 0 ? "Not started yet — begin your journey!" : `${t.pct}% complete · ${t.lessons} lessons`}
                  </p>
                </div>

                {/* Progress */}
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-xs font-semibold font-lexend text-on-surface">
                      {t.pct === 0 ? "Not Started" : `${t.pct}% Complete`}
                    </span>
                    <span className="text-xs font-lexend text-outline">{t.lessons} Lessons</span>
                  </div>
                  <div className="w-full h-3 bg-surface-container rounded-full overflow-hidden">
                    {t.pct > 0 && (
                      <div className={`h-full ${t.bar} rounded-full shimmer`} style={{ width: `${t.pct}%` }} />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </section>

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
