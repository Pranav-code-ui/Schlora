import Link from "next/link";

export default function RolePage() {
  return (
    <div className="min-h-dvh bg-background flex flex-col items-center justify-center px-5 py-12 relative overflow-hidden">

      {/* Background blobs */}
      <div className="absolute top-[10%] left-[5%] w-72 h-72 blob-primary -z-10" />
      <div className="absolute bottom-[10%] right-[5%] w-96 h-96 blob-secondary -z-10" />

      {/* Logo */}
      <header className="fixed top-0 left-0 w-full flex items-center justify-center h-20 z-40">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-3xl icon-filled">menu_book</span>
          <span
            className="text-xl font-bold font-jakarta tracking-tight"
            style={{ background: "linear-gradient(to right,#4648d4,#6b38d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
          >
            Schlora
          </span>
        </div>
      </header>

      <main className="w-full max-w-4xl mt-16 flex flex-col items-center gap-10">

        {/* Coach bubble */}
        <div className="w-full max-w-2xl bg-secondary-container text-on-secondary-container p-6 rounded-2xl border-2 border-secondary/20 relative tinted-shadow">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-white text-xl icon-filled">smart_toy</span>
            </div>
            <p className="font-lexend text-base font-medium text-white leading-relaxed">
              Hello there! I&apos;m your AI Coach. To give you the best experience, I need to know who I&apos;m helping today.
            </p>
          </div>
          {/* tail */}
          <div className="absolute -bottom-3 left-8 w-6 h-6 bg-secondary-container border-r border-b border-secondary/20 rotate-45" />
        </div>

        {/* Heading */}
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-jakarta text-on-background mb-3">Choose your path</h1>
          <p className="font-lexend text-on-surface-variant">We&apos;ll tailor your dashboard based on your role.</p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full px-2">

          {/* Student card */}
          <Link
            href="/dashboard"
            className="squishy group flex flex-col items-center text-center bg-white border-2 border-primary p-10 rounded-[2rem] tinted-shadow-lg transition-all duration-300 hover:-translate-y-2 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 bg-primary px-4 py-1.5 rounded-bl-2xl text-white text-xs font-semibold font-lexend tracking-wide">
              RECOMMENDED
            </div>
            <div className="w-32 h-32 mb-8 rounded-full bg-primary-fixed flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
              <span className="material-symbols-outlined text-primary text-6xl icon-filled">school</span>
            </div>
            <h2 className="text-2xl font-bold font-jakarta text-primary mb-3">I am a Student</h2>
            <p className="font-lexend text-sm text-on-surface-variant mb-8 leading-relaxed max-w-xs">
              Personalized study plans, AI tutoring, and fun rewards to ace your goals.
            </p>
            <div className="w-full btn-gradient text-white font-semibold font-lexend py-4 px-8 rounded-xl flex items-center justify-center gap-2">
              Get Started
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </div>
          </Link>

          {/* Parent card */}
          <Link
            href="/parent"
            className="squishy group flex flex-col items-center text-center bg-white border border-outline-variant p-10 rounded-[2rem] tinted-shadow transition-all duration-300 hover:-translate-y-2 hover:border-secondary hover:tinted-shadow-lg"
          >
            <div className="w-32 h-32 mb-8 rounded-full bg-secondary-fixed flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
              <span className="material-symbols-outlined text-secondary text-6xl icon-filled">family_restroom</span>
            </div>
            <h2 className="text-2xl font-bold font-jakarta text-secondary mb-3">I am a Parent</h2>
            <p className="font-lexend text-sm text-on-surface-variant mb-8 leading-relaxed max-w-xs">
              Track progress, set milestones, and support your child&apos;s academic journey.
            </p>
            <div className="w-full border-2 border-secondary text-secondary font-semibold font-lexend py-4 px-8 rounded-xl flex items-center justify-center gap-2 group-hover:bg-secondary group-hover:text-white transition-colors">
              Parent Dashboard
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </div>
          </Link>
        </div>

        <p className="font-lexend text-sm text-on-surface-variant">
          Already have an account?{" "}
          <Link href="/auth/login" className="text-primary font-semibold hover:underline">Sign In</Link>
        </p>
      </main>

      {/* Help FAB */}
      <button className="fixed bottom-8 right-8 w-12 h-12 bg-surface-container-highest rounded-full tinted-shadow border border-outline-variant flex items-center justify-center hover:bg-surface-container-high transition-colors squishy">
        <span className="material-symbols-outlined text-on-surface text-[20px]">help_outline</span>
      </button>
    </div>
  );
}
