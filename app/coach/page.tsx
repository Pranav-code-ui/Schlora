import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import MobileNav from "@/components/MobileNav";

const chips = ["Explain this topic", "Help me study today", "Test me", "Summarize notes"];

export default function CoachPage() {
  return (
    <div className="h-dvh bg-background flex overflow-hidden">
      <Sidebar />

      <div className="flex-1 flex flex-col md:ml-72 h-full">
        <TopBar title="Chat with Coach Alex" />

        {/* Chat scroll area */}
        <section className="flex-1 overflow-y-auto pt-16 pb-48 px-4 md:px-8 thin-scroll">
          <div className="max-w-3xl mx-auto pt-10 flex flex-col gap-8">

            {/* Welcome hero */}
            <div className="flex flex-col items-center text-center py-12 px-6 bg-white rounded-[2rem] border border-slate-100 tinted-shadow mb-4">
              <div className="w-20 h-20 bg-secondary-container rounded-3xl flex items-center justify-center mb-4 shadow-lg rotate-3"
                style={{ boxShadow: "0 8px 24px rgba(107,56,212,0.2)" }}>
                <span className="material-symbols-outlined text-white text-4xl icon-filled">smart_toy</span>
              </div>
              <h3 className="text-xl font-bold font-jakarta text-on-background mb-2">Ready to study, Alex?</h3>
              <p className="font-lexend text-sm text-on-surface-variant max-w-md">
                I&apos;m your AI Coach. I can help you solve problems, practice for exams, or help you stay organised today.
              </p>
            </div>

            {/* AI message */}
            <div className="flex items-start gap-3 max-w-[85%]">
              <div className="w-10 h-10 rounded-xl bg-secondary-container flex-shrink-0 flex items-center justify-center shadow-md">
                <span className="material-symbols-outlined text-white text-[18px] icon-filled">smart_toy</span>
              </div>
              <div className="msg-ai coach-bubble p-5">
                <p className="text-sm font-semibold font-lexend text-secondary mb-1">Coach Alex</p>
                <p className="text-sm font-lexend text-on-surface-variant leading-relaxed">
                  Hello Alex! I see you have a Mid-term Science test coming up in 3 days. Would you like to start with a quick review of the Periodic Table today?
                </p>
              </div>
            </div>

            {/* User message */}
            <div className="flex items-start gap-3 flex-row-reverse max-w-[85%] ml-auto">
              <div className="w-10 h-10 rounded-xl bg-surface-container-high flex-shrink-0 flex items-center justify-center border border-indigo-100">
                <span className="material-symbols-outlined text-primary text-[18px]">person</span>
              </div>
              <div className="msg-user p-5">
                <p className="text-sm font-lexend leading-relaxed">
                  Yes please! I&apos;m struggling with the difference between ionic and covalent bonds. Can you explain that?
                </p>
              </div>
            </div>

            {/* AI response with info cards */}
            <div className="flex items-start gap-3 max-w-[85%]">
              <div className="w-10 h-10 rounded-xl bg-secondary-container flex-shrink-0 flex items-center justify-center shadow-md">
                <span className="material-symbols-outlined text-white text-[18px] icon-filled">smart_toy</span>
              </div>
              <div className="msg-ai coach-bubble p-5 w-full">
                <p className="text-sm font-semibold font-lexend text-secondary mb-1">Coach Alex</p>
                <p className="text-sm font-lexend text-on-surface-variant leading-relaxed mb-4">
                  Of course! Think of it like this: <strong className="text-on-surface">Ionic bonding</strong> is like a <em>gift</em> (one atom gives an electron), while{" "}
                  <strong className="text-on-surface">Covalent bonding</strong> is like <em>sharing</em> (atoms hold the same electron pair).
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[
                    { icon: "bolt",       color: "text-primary",   label: "Ionic",    desc: "Between metals & non-metals. Creates charged ions that attract each other." },
                    { icon: "join_inner", color: "text-secondary", label: "Covalent", desc: "Between two non-metals. Electrons are shared equally between atoms." },
                  ].map((c) => (
                    <div key={c.label} className="bg-surface-container-low p-4 rounded-xl border border-surface-container-high">
                      <h4 className={`text-sm font-semibold font-lexend ${c.color} flex items-center gap-2 mb-2`}>
                        <span className="material-symbols-outlined text-[16px]">{c.icon}</span>
                        {c.label}
                      </h4>
                      <p className="text-xs font-lexend text-on-surface-variant">{c.desc}</p>
                    </div>
                  ))}
                </div>
                {/* Progress */}
                <div className="mt-5 flex items-center gap-3">
                  <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-secondary h-full w-1/3 rounded-full shimmer" />
                  </div>
                  <span className="text-xs font-semibold font-lexend text-on-surface-variant whitespace-nowrap">33% Lesson Progress</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Fixed input area */}
        <footer className="fixed bottom-0 right-0 w-full md:w-[calc(100%-18rem)] bg-white/95 backdrop-blur-md border-t border-slate-100 px-4 md:px-8 pb-6 pt-4 z-30">
          <div className="max-w-3xl mx-auto flex flex-col gap-3">

            {/* Chips */}
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
              {chips.map((c) => (
                <button key={c}
                  className="squishy flex-shrink-0 px-4 py-2 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded-full text-xs font-semibold font-lexend hover:bg-indigo-100 transition-colors">
                  {c}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="relative flex items-center gap-2">
              <span className="absolute left-4 text-slate-400 material-symbols-outlined text-[20px]">attach_file</span>
              <input
                type="text"
                placeholder="Ask anything..."
                className="w-full h-14 pl-12 pr-16 bg-slate-50 border-2 border-slate-100 rounded-2xl font-lexend text-sm focus:bg-white focus:border-primary/50 focus:ring-2 focus:ring-primary/10 outline-none transition-all"
              />
              <button className="squishy absolute right-2 w-10 h-10 btn-gradient text-white rounded-xl flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]">send</span>
              </button>
            </div>
            <p className="text-[10px] text-center text-slate-400 font-lexend">
              Coach Alex can make mistakes. Verify important info with your teacher.
            </p>
          </div>
        </footer>

      </div>
      <MobileNav />
    </div>
  );
}
