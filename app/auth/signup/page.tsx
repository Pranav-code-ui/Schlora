"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient, isSupabaseConfigured } from "@/lib/supabase";

export default function SignupPage() {
  const router      = useRouter();
  const configured  = isSupabaseConfigured();

  const [name, setName]         = useState("");
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [agreed, setAgreed]     = useState(false);
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) { setError("Please agree to the Terms of Service."); return; }
    if (password.length < 8) { setError("Password must be at least 8 characters."); return; }
    setError("");
    setLoading(true);

    // Demo mode — no Supabase configured yet
    if (!configured) {
      await new Promise((r) => setTimeout(r, 600));
      router.push("/auth/role");
      return;
    }

    const supabase = createClient();
    const { data, error: authError } = await supabase.auth.signUp({
      email, password,
      options: { data: { name, role: "student" } },
    });

    if (authError) { setError(authError.message); setLoading(false); return; }
    if (data.user) router.push("/auth/role");
  };

  const handleGoogle = async () => {
    if (!configured) { router.push("/auth/role"); return; }
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options:  { redirectTo: `${window.location.origin}/auth/callback` },
    });
  };

  return (
    <div className="min-h-dvh bg-background flex flex-col lg:flex-row">

      {/* Left hero (desktop only) */}
      <section className="hidden lg:flex w-7/12 relative bg-primary-container items-center justify-center p-12 overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 30%,#fff 0%,transparent 50%),radial-gradient(circle at 80% 70%,#fff 0%,transparent 50%)" }} />
        <div className="relative z-10 max-w-xl text-on-primary-container">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8 font-semibold font-lexend text-xs text-white">
            <span className="material-symbols-outlined text-sm icon-filled">stars</span>
            GRADES 6–10 · CBSE, ICSE, IB, IGCSE
          </span>
          <h1 className="text-5xl font-bold font-jakarta text-white mb-6 leading-tight">
            Unlock your full potential with{" "}
            <span className="text-tertiary-fixed">AI-powered</span> learning.
          </h1>
          <p className="font-lexend text-white/90 text-lg leading-relaxed">
            Join students achieving their academic goals through personalized coaching and smart study paths.
          </p>
          <div className="mt-10 bg-secondary-container p-6 rounded-2xl border-2 border-white/20 coach-bubble relative">
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-white icon-filled">smart_toy</span>
              </div>
              <div>
                <p className="font-bold text-white font-lexend mb-1">Coach Alex says 👋</p>
                <p className="text-white/90 font-lexend text-sm italic">
                  &quot;I&apos;ve prepared a personalized study path for your upcoming exam. Let&apos;s get started!&quot;
                </p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-10">
            {[
              { icon: "auto_awesome", title: "Adaptive Learning", desc: "Content that grows with you." },
              { icon: "bolt",         title: "Quick Mastery",     desc: "Study 2× more effectively." },
            ].map((f) => (
              <div key={f.title} className="bg-white/5 backdrop-blur-md p-4 rounded-xl border border-white/10">
                <span className="material-symbols-outlined text-white mb-2 block text-[22px]">{f.icon}</span>
                <h3 className="font-semibold font-lexend text-white text-sm">{f.title}</h3>
                <p className="text-xs text-white/70 font-lexend mt-0.5">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Right form */}
      <section className="w-full lg:w-5/12 bg-white flex flex-col p-8 md:p-12 overflow-y-auto">
        <div className="max-w-md w-full mx-auto my-auto">

          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-primary-container rounded-xl flex items-center justify-center">
              <span className="material-symbols-outlined text-white icon-filled">menu_book</span>
            </div>
            <div>
              <h2 className="text-lg font-bold font-jakarta text-on-surface">Schlora</h2>
              <p className="text-[10px] text-outline font-semibold font-lexend tracking-widest uppercase">AI Study Coach</p>
            </div>
          </div>

          <h3 className="text-2xl font-bold font-jakarta text-on-surface mb-1">Create your account</h3>
          <p className="text-sm font-lexend text-on-surface-variant mb-8">Start your journey to academic excellence.</p>

          <div className="grid grid-cols-2 gap-3 mb-6">
            <button onClick={handleGoogle} className="squishy flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-outline-variant hover:bg-surface-container transition-colors font-semibold font-lexend text-sm text-on-surface">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Google
            </button>
            <button className="squishy flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-outline-variant hover:bg-surface-container transition-colors font-semibold font-lexend text-sm text-on-surface">
              <span className="material-symbols-outlined text-[20px]">phone_iphone</span>
              Phone OTP
            </button>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-outline-variant" />
            <span className="text-xs font-semibold font-lexend text-outline uppercase tracking-wider">Or email</span>
            <div className="flex-1 h-px bg-outline-variant" />
          </div>

          {error && (
            <div className="mb-4 p-3 bg-error/10 border border-error/20 rounded-xl flex items-center gap-2">
              <span className="material-symbols-outlined text-error text-[18px]">error</span>
              <p className="text-sm font-lexend text-error">{error}</p>
            </div>
          )}

          <form onSubmit={handleSignup} className="flex flex-col gap-4">
            {[
              { id: "name",     label: "Full Name",     type: "text",     icon: "person", value: name,     setter: setName,     placeholder: "Alex Johnson"    },
              { id: "email",    label: "Email Address", type: "email",    icon: "mail",   value: email,    setter: setEmail,    placeholder: "alex@school.edu" },
              { id: "password", label: "Password",      type: "password", icon: "lock",   value: password, setter: setPassword, placeholder: "••••••••"        },
            ].map((f) => (
              <div key={f.id}>
                <label className="text-sm font-semibold font-lexend text-on-surface-variant mb-1.5 block" htmlFor={f.id}>{f.label}</label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-[20px] group-focus-within:text-primary transition-colors">{f.icon}</span>
                  <input
                    id={f.id} type={f.type} required value={f.value}
                    onChange={(e) => (f.setter as (v: string) => void)(e.target.value)}
                    placeholder={f.placeholder}
                    className="w-full h-12 pl-11 pr-4 bg-surface-container-low border-2 border-transparent focus:border-primary focus:bg-white rounded-xl font-lexend text-sm outline-none transition-all"
                  />
                </div>
                {f.id === "password" && <p className="text-xs font-lexend text-on-surface-variant mt-1 px-1">Must be at least 8 characters.</p>}
              </div>
            ))}

            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="w-4 h-4 mt-0.5 rounded border-outline-variant accent-[#4648d4]" />
              <span className="text-xs font-lexend text-on-surface-variant leading-relaxed">
                I agree to the{" "}
                <Link href="/terms" className="text-primary font-semibold underline">Terms of Service</Link>
                {" "}and{" "}
                <Link href="/privacy" className="text-primary font-semibold underline">Privacy Policy</Link>.
              </span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="squishy w-full h-14 btn-gradient text-white font-semibold font-lexend rounded-xl flex items-center justify-center gap-2 mt-2 disabled:opacity-70"
            >
              {loading ? (
                <span className="material-symbols-outlined animate-spin">progress_activity</span>
              ) : (
                <>Create Account <span className="material-symbols-outlined text-[20px]">arrow_forward</span></>
              )}
            </button>
          </form>

          <p className="text-center mt-6 text-sm font-lexend text-on-surface-variant">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-primary font-semibold hover:underline">Sign in</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
