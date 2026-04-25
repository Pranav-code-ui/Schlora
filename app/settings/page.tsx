import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import MobileNav from "@/components/MobileNav";

const settingSections = [
  {
    title: "Account",
    icon: "person",
    items: [
      { label: "Full Name",        value: "Alex Johnson",        type: "text"   },
      { label: "Email Address",    value: "alex@school.edu",     type: "text"   },
      { label: "Grade",            value: "Grade 9",             type: "select" },
      { label: "Board / Curriculum", value: "CBSE",             type: "select" },
    ],
  },
  {
    title: "Notifications",
    icon: "notifications",
    items: [
      { label: "Study Reminders",  value: "On",  type: "toggle" },
      { label: "Test Alerts",      value: "On",  type: "toggle" },
      { label: "Coach Tips",       value: "Off", type: "toggle" },
      { label: "Weekly Report",    value: "On",  type: "toggle" },
    ],
  },
  {
    title: "Study Preferences",
    icon: "tune",
    items: [
      { label: "Daily Study Goal",  value: "90 minutes",         type: "select" },
      { label: "Preferred Study Time", value: "Evening",        type: "select" },
      { label: "Session Duration",  value: "30 minutes",         type: "select" },
    ],
  },
];

const dangerItems = [
  { label: "Log Out",         icon: "logout",       color: "text-on-surface-variant" },
  { label: "Delete Account",  icon: "delete_forever", color: "text-error" },
];

export default function SettingsPage() {
  return (
    <div className="min-h-dvh bg-background">
      <Sidebar />
      <TopBar title="Settings" />

      <main className="md:pl-72 pt-16 pb-24 md:pb-10">
        <div className="max-w-[700px] mx-auto px-5 py-8">

          {/* Profile hero */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 tinted-shadow mb-6 flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-primary-fixed flex items-center justify-center text-xl font-bold font-jakarta text-primary flex-shrink-0">
              AJ
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-bold font-jakarta text-on-surface">Alex Johnson</h2>
              <p className="text-sm font-lexend text-on-surface-variant">Grade 9 · CBSE</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold font-lexend text-primary bg-primary-fixed px-2.5 py-1 rounded-full">
                  <span className="material-symbols-outlined text-[12px] icon-filled">star</span>
                  Free Plan
                </span>
                <button className="text-xs font-semibold font-lexend text-secondary hover:underline">
                  Upgrade to Pro →
                </button>
              </div>
            </div>
            <button className="squishy px-4 py-2 btn-gradient text-white font-semibold font-lexend text-sm rounded-xl flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px]">edit</span>
              Edit
            </button>
          </div>

          {/* Setting sections */}
          {settingSections.map((section) => (
            <div key={section.title} className="bg-white rounded-3xl border border-slate-100 tinted-shadow mb-5 overflow-hidden">
              {/* Section header */}
              <div className="flex items-center gap-2 px-6 py-4 border-b border-slate-100">
                <span className="material-symbols-outlined text-primary text-[18px]">{section.icon}</span>
                <h3 className="text-sm font-bold font-jakarta text-on-surface">{section.title}</h3>
              </div>

              {/* Items */}
              <div className="divide-y divide-slate-50">
                {section.items.map((item) => (
                  <div key={item.label} className="flex items-center justify-between px-6 py-4 hover:bg-slate-50 transition-colors">
                    <span className="text-sm font-lexend text-on-surface">{item.label}</span>

                    {item.type === "toggle" ? (
                      <div className={`relative w-11 h-6 rounded-full cursor-pointer transition-colors ${item.value === "On" ? "bg-primary" : "bg-outline-variant"}`}>
                        <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all ${item.value === "On" ? "left-5.5" : "left-0.5"}`} />
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold font-lexend text-on-surface-variant">{item.value}</span>
                        <span className="material-symbols-outlined text-outline text-[18px]">chevron_right</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Subscription card */}
          <div className="bg-primary-container p-6 rounded-3xl mb-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 pointer-events-none" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                <span className="material-symbols-outlined text-white icon-filled">workspace_premium</span>
                <h3 className="font-bold font-jakarta text-white">Unlock Schlora Pro</h3>
              </div>
              <p className="text-sm font-lexend text-white/90 mb-4">
                Unlimited AI coaching, full test analytics, parent dashboard & more.
              </p>
              <div className="flex items-center gap-3">
                <button className="squishy px-5 py-2.5 bg-white text-primary font-bold font-lexend text-sm rounded-full">
                  Upgrade — ₹299/mo
                </button>
                <button className="text-xs font-lexend text-white/80 hover:text-white">
                  See features →
                </button>
              </div>
            </div>
          </div>

          {/* Danger zone */}
          <div className="bg-white rounded-3xl border border-slate-100 tinted-shadow overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100">
              <h3 className="text-sm font-bold font-jakarta text-on-surface">Account Actions</h3>
            </div>
            <div className="divide-y divide-slate-50">
              {dangerItems.map((item) => (
                <button
                  key={item.label}
                  className="w-full flex items-center gap-3 px-6 py-4 hover:bg-slate-50 transition-colors text-left"
                >
                  <span className={`material-symbols-outlined text-[20px] ${item.color}`}>{item.icon}</span>
                  <span className={`text-sm font-semibold font-lexend ${item.color}`}>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Version footer */}
          <p className="text-center text-xs font-lexend text-outline mt-8">Schlora v1.0.0 · Made with ♥ for students</p>

        </div>
      </main>

      <MobileNav />
    </div>
  );
}
