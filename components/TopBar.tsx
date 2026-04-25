export default function TopBar({ title }: { title?: string }) {
  return (
    <header className="fixed top-0 right-0 w-full md:w-[calc(100%-18rem)] flex items-center justify-between px-6 h-16 bg-white/80 backdrop-blur-md z-40 border-b border-slate-200 tinted-shadow-hdr">

      {/* Left — page title on mobile, hamburger */}
      <div className="flex items-center gap-3">
        <span className="material-symbols-outlined text-primary md:hidden">menu</span>
        <span
          className="text-base font-bold font-jakarta tracking-tight md:block"
          style={{ background: "linear-gradient(to right,#4648d4,#6b38d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
        >
          {title ?? "Schlora"}
        </span>
      </div>

      {/* Right — notification + avatar */}
      <div className="flex items-center gap-3">
        <button className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-indigo-50 transition-colors">
          <span className="material-symbols-outlined text-on-surface-variant text-[20px]">notifications</span>
        </button>
        <div className="w-9 h-9 rounded-full border-2 border-primary overflow-hidden bg-primary-fixed flex items-center justify-center">
          <span className="material-symbols-outlined text-primary text-[18px] icon-filled">person</span>
        </div>
      </div>
    </header>
  );
}
