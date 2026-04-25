"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Dashboard", icon: "dashboard",         href: "/dashboard" },
  { label: "AI Coach",  icon: "smart_toy",         href: "/coach"     },
  { label: "Learn",     icon: "school",            href: "/learn"     },
  { label: "Tasks",     icon: "assignment",        href: "/tasks"     },
  { label: "Planner",   icon: "calendar_month",    href: "/planner"   },
  { label: "Tests",     icon: "quiz",              href: "/tests"     },
  { label: "Progress",  icon: "trending_up",       href: "/progress"  },
  { label: "Settings",  icon: "settings",          href: "/settings"  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex fixed left-0 top-0 h-full w-72 flex-col bg-white border-r border-slate-100 z-50 py-6">

      {/* Brand */}
      <div className="px-6 mb-8 flex items-center gap-2">
        <span className="material-symbols-outlined text-primary text-2xl icon-filled">menu_book</span>
        <span
          className="text-xl font-bold font-jakarta tracking-tight"
          style={{ background: "linear-gradient(to right,#4648d4,#6b38d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
        >
          Schlora
        </span>
      </div>

      {/* User pill */}
      <div className="px-6 mb-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary-container flex items-center justify-center">
          <span className="material-symbols-outlined text-white">person</span>
        </div>
        <div>
          <p className="text-sm font-semibold font-lexend text-on-surface">Alex Johnson</p>
          <p className="text-xs text-on-surface-variant font-lexend">Grade 10 · CBSE</p>
        </div>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 flex flex-col gap-1 px-3">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-lexend text-sm font-semibold active:scale-[0.97]
                ${active
                  ? "bg-indigo-50 text-indigo-700 border-r-4 border-primary"
                  : "text-slate-500 hover:bg-slate-50 hover:text-indigo-600"
                }`}
            >
              <span
                className="material-symbols-outlined text-[20px]"
                style={active ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                {item.icon}
              </span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Premium badge */}
      <div className="px-6 mt-auto">
        <div className="p-4 bg-primary-fixed rounded-2xl">
          <p className="text-xs font-bold text-on-primary-fixed font-lexend">Premium Plan</p>
          <p className="text-[10px] text-on-primary-fixed-variant mt-1 font-lexend">All AI features unlocked</p>
        </div>
      </div>
    </aside>
  );
}
