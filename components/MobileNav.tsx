"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { label: "Home",     icon: "dashboard",   href: "/dashboard" },
  { label: "Learn",    icon: "school",      href: "/learn"     },
  { label: "Tasks",    icon: "assignment",  href: "/tasks"     },
  { label: "Stats",    icon: "trending_up", href: "/progress"  },
  { label: "Settings", icon: "settings",   href: "/settings"  },
];

export default function MobileNav() {
  const pathname = usePathname();
  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full bg-white/95 backdrop-blur-md border-t border-slate-100 flex justify-around items-center h-16 z-40 px-2">
      {tabs.map((tab) => {
        const active = pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`flex flex-col items-center gap-0.5 py-2 px-3 rounded-xl transition-colors
              ${active ? "text-primary" : "text-on-surface-variant"}`}
          >
            <span
              className="material-symbols-outlined text-[22px]"
              style={active ? { fontVariationSettings: "'FILL' 1" } : {}}
            >
              {tab.icon}
            </span>
            <span className="text-[10px] font-semibold font-lexend">{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
