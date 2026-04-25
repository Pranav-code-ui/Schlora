import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";

const stats = [
  { label: "Total Users",           value: "2,481",  icon: "group",               color: "text-primary",      bg: "bg-indigo-50"   },
  { label: "Active Subscriptions",  value: "1,134",  icon: "workspace_premium",   color: "text-secondary",    bg: "bg-violet-50"   },
  { label: "Revenue (This Month)",  value: "₹7.2L",  icon: "payments",            color: "text-emerald-600",  bg: "bg-emerald-50"  },
  { label: "AI Sessions Today",     value: "8,920",  icon: "smart_toy",           color: "text-amber-600",    bg: "bg-amber-50"    },
];

const recentUsers = [
  { name: "Priya Sharma",   email: "priya@gmail.com",   role: "student", plan: "Family", joined: "Apr 25" },
  { name: "Rahul Mehta",    email: "rahul@gmail.com",   role: "parent",  plan: "Basic",  joined: "Apr 24" },
  { name: "Ananya Singh",   email: "ananya@gmail.com",  role: "student", plan: "Max",    joined: "Apr 23" },
  { name: "Vikram Patel",   email: "vikram@gmail.com",  role: "parent",  plan: "Family", joined: "Apr 22" },
  { name: "Sneha Reddy",    email: "sneha@gmail.com",   role: "student", plan: "Basic",  joined: "Apr 21" },
];

const curriculum = [
  { board: "CBSE",  grades: "6–10", subjects: 25, chapters: 182, topics: 820 },
  { board: "ICSE",  grades: "6–10", subjects: 0,  chapters: 0,   topics: 0   },
  { board: "IB",    grades: "6–10", subjects: 0,  chapters: 0,   topics: 0   },
];

export default function AdminPage() {
  return (
    <div className="min-h-dvh bg-background">
      <Sidebar />
      <TopBar title="Admin Panel" />

      <main className="md:pl-72 pt-16 pb-10">
        <div className="max-w-[1200px] mx-auto px-5 py-8">

          {/* Header */}
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold font-jakarta text-on-background">Admin Panel</h1>
              <p className="text-sm font-lexend text-on-surface-variant mt-1">Manage users, curriculum, and monitor the platform.</p>
            </div>
            <span className="flex items-center gap-1.5 text-xs font-bold font-lexend text-error bg-error/10 px-3 py-1.5 rounded-full">
              <span className="material-symbols-outlined text-[14px]">admin_panel_settings</span>
              Admin Access
            </span>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {stats.map((s) => (
              <div key={s.label} className="bg-white p-5 rounded-2xl border border-slate-100 tinted-shadow">
                <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center mb-3`}>
                  <span className={`material-symbols-outlined ${s.color} text-[20px]`}>{s.icon}</span>
                </div>
                <p className="text-2xl font-bold font-jakarta text-on-surface">{s.value}</p>
                <p className="text-xs font-lexend text-on-surface-variant mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">

            {/* Recent users — 7 cols */}
            <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-100 tinted-shadow">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-base font-bold font-jakarta text-on-surface">Recent Users</h3>
                <button className="text-xs font-semibold font-lexend text-primary hover:underline">View all</button>
              </div>
              <div className="flex flex-col gap-2">
                {recentUsers.map((user) => (
                  <div key={user.email} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                    <div className="w-9 h-9 rounded-xl bg-primary-fixed flex items-center justify-center text-xs font-bold font-jakarta text-primary flex-shrink-0">
                      {user.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold font-lexend text-on-surface">{user.name}</p>
                      <p className="text-xs font-lexend text-on-surface-variant">{user.email}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <span className={`text-[10px] font-bold font-lexend px-2 py-0.5 rounded-full capitalize
                        ${user.role === "student" ? "bg-indigo-50 text-primary" : "bg-violet-50 text-secondary"}`}>
                        {user.role}
                      </span>
                      <p className="text-[10px] font-lexend text-outline mt-0.5">{user.plan} · {user.joined}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Side panels — 5 cols */}
            <div className="lg:col-span-5 flex flex-col gap-5">

              {/* Curriculum status */}
              <div className="bg-white p-6 rounded-3xl border border-slate-100 tinted-shadow">
                <h3 className="text-base font-bold font-jakarta text-on-surface mb-4">Curriculum Coverage</h3>
                <div className="flex flex-col gap-3">
                  {curriculum.map((c) => (
                    <div key={c.board} className="flex items-center justify-between p-3 bg-surface-container-low rounded-xl">
                      <div>
                        <p className="text-sm font-semibold font-lexend text-on-surface">{c.board}</p>
                        <p className="text-xs font-lexend text-on-surface-variant">Grades {c.grades}</p>
                      </div>
                      {c.topics > 0 ? (
                        <div className="text-right">
                          <p className="text-sm font-bold font-jakarta text-emerald-600">{c.topics} topics</p>
                          <p className="text-[10px] font-lexend text-on-surface-variant">{c.chapters} chapters</p>
                        </div>
                      ) : (
                        <span className="text-[10px] font-bold font-lexend text-amber-700 bg-amber-50 px-2 py-1 rounded-full">Not added</span>
                      )}
                    </div>
                  ))}
                </div>
                <button className="squishy w-full mt-4 py-2.5 border-2 border-dashed border-outline-variant text-on-surface-variant font-semibold font-lexend text-sm rounded-xl hover:border-primary hover:text-primary transition-all flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-[16px]">add</span>
                  Add Curriculum
                </button>
              </div>

              {/* Quick actions */}
              <div className="bg-white p-6 rounded-3xl border border-slate-100 tinted-shadow">
                <h3 className="text-base font-bold font-jakarta text-on-surface mb-4">Admin Actions</h3>
                <div className="flex flex-col gap-2">
                  {[
                    { label: "Manage Users",       icon: "manage_accounts", color: "text-primary"   },
                    { label: "View Subscriptions", icon: "receipt_long",    color: "text-secondary" },
                    { label: "AI Response Log",    icon: "history",         color: "text-amber-600" },
                    { label: "Send Announcement",  icon: "campaign",        color: "text-emerald-600"},
                  ].map((item) => (
                    <button
                      key={item.label}
                      className="squishy flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors text-left w-full"
                    >
                      <span className={`material-symbols-outlined ${item.color} text-[20px]`}>{item.icon}</span>
                      <span className="text-sm font-lexend text-on-surface">{item.label}</span>
                      <span className="material-symbols-outlined text-outline text-[18px] ml-auto">chevron_right</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
