import Link from "next/link";

const plans = [
  {
    id:       "basic",
    name:     "Basic",
    price:    499,
    children: 1,
    tag:      null,
    features: [
      "1 student account",
      "AI Study Coach (50 sessions/mo)",
      "Daily study tasks & planner",
      "5 AI-generated quizzes/mo",
      "Basic progress reports",
      "Email support",
    ],
    cta:      "Get Started",
    gradient: false,
  },
  {
    id:       "family",
    name:     "Family",
    price:    749,
    children: 2,
    tag:      "MOST POPULAR",
    features: [
      "Up to 2 student accounts",
      "Unlimited AI coaching sessions",
      "Full assessment engine",
      "Parent dashboard with live updates",
      "Weekly progress reports (email)",
      "Parent can assign tests",
      "Priority support",
    ],
    cta:      "Start Family Plan",
    gradient: true,
  },
  {
    id:       "max",
    name:     "Max",
    price:    1199,
    children: 4,
    tag:      null,
    features: [
      "Up to 4 student accounts",
      "Everything in Family",
      "Unlimited quizzes & exams",
      "Advanced analytics & trends",
      "Exam countdown & exam prep mode",
      "Dedicated support",
    ],
    cta:      "Get Max Plan",
    gradient: false,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-dvh bg-background">

      {/* Nav */}
      <header className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md border-b border-slate-100 h-16 flex items-center justify-between px-6 z-40">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary icon-filled">menu_book</span>
          <span className="text-lg font-bold font-jakarta text-on-surface">Schlora</span>
        </div>
        <div className="flex gap-3">
          <Link href="/auth/login" className="px-4 py-2 border border-outline-variant text-on-surface-variant font-semibold font-lexend text-sm rounded-full hover:border-primary hover:text-primary transition-all">
            Sign In
          </Link>
          <Link href="/auth/signup" className="squishy px-4 py-2 btn-gradient text-white font-semibold font-lexend text-sm rounded-full">
            Get Started
          </Link>
        </div>
      </header>

      <main className="pt-28 pb-20 px-5">

        {/* Hero */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold font-lexend text-primary bg-primary-fixed px-3 py-1.5 rounded-full mb-4">
            <span className="material-symbols-outlined text-[14px] icon-filled">stars</span>
            Simple, transparent pricing
          </span>
          <h1 className="text-4xl font-bold font-jakarta text-on-background mb-4">Plans for every family</h1>
          <p className="text-sm font-lexend text-on-surface-variant">
            Cancel anytime. No hidden fees. Powered by the latest Claude AI.
          </p>
        </div>

        {/* Plans */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative p-8 rounded-3xl flex flex-col
                ${plan.gradient
                  ? "bg-primary-container text-white"
                  : "bg-white border border-slate-100 tinted-shadow"
                }`}
            >
              {plan.tag && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-secondary text-white text-[10px] font-bold font-lexend px-4 py-1.5 rounded-full whitespace-nowrap">
                  {plan.tag}
                </div>
              )}

              <div className="mb-6">
                <p className={`text-xs font-bold font-lexend uppercase tracking-widest mb-2 ${plan.gradient ? "text-white/70" : "text-on-surface-variant"}`}>
                  {plan.name}
                </p>
                <div className="flex items-end gap-1">
                  <span className="text-4xl font-bold font-jakarta">₹{plan.price}</span>
                  <span className={`text-sm font-lexend mb-1 ${plan.gradient ? "text-white/70" : "text-on-surface-variant"}`}>/month</span>
                </div>
                <p className={`text-xs font-lexend mt-1 ${plan.gradient ? "text-white/70" : "text-on-surface-variant"}`}>
                  For up to {plan.children} {plan.children === 1 ? "child" : "children"}
                </p>
              </div>

              <ul className="flex flex-col gap-3 flex-1 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <span className={`material-symbols-outlined text-[16px] flex-shrink-0 mt-0.5 ${plan.gradient ? "text-white" : "text-emerald-500"}`}>
                      check_circle
                    </span>
                    <span className={`text-sm font-lexend ${plan.gradient ? "text-white/90" : "text-on-surface"}`}>{f}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/auth/signup"
                className={`squishy w-full py-3.5 rounded-2xl font-semibold font-lexend text-sm text-center transition-all
                  ${plan.gradient
                    ? "bg-white text-primary hover:bg-indigo-50"
                    : "btn-gradient text-white"
                  }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        {/* FAQ / guarantee */}
        <div className="max-w-2xl mx-auto mt-16 text-center">
          <div className="flex items-center justify-center gap-6 flex-wrap text-sm font-lexend text-on-surface-variant">
            <span className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-emerald-500 text-[18px]">verified</span>
              7-day free trial
            </span>
            <span className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-emerald-500 text-[18px]">lock</span>
              Secure payments via Razorpay
            </span>
            <span className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-emerald-500 text-[18px]">cancel</span>
              Cancel anytime
            </span>
          </div>
        </div>

      </main>
    </div>
  );
}
