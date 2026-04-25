"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient, isSupabaseConfigured } from "@/lib/supabase";

export default function LoginPage() {
  const router   = useRouter();
  const configured = isSupabaseConfigured();

  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Demo mode — no Supabase configured yet
    if (!configured) {
      await new Promise((r) => setTimeout(r, 600));
      router.push("/dashboard");
      return;
    }

    const supabase = createClient();
    const { data, error: authError } = await supabase.auth.signInWithPassword({ email, password });
    if (authError) { setError(authError.message); setLoading(false); return; }
    const { data: userRow } = await supabase.from("users").select("role").eq("id", data.user.id).single();
    router.push(userRow?.role === "parent" ? "/parent" : "/dashboard");
  };

  const handleGoogle = async () => {
    if (!configured) { router.push("/dashboard"); return; }
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options:  { redirectTo: `${window.location.origin}/auth/callback` },
    });
  };

  return (
    <div className="min-h-dvh bg-background flex flex-col relative overflow-hidden">

      <div className="absolute -top-24 -left-24 w-80 h-80 blob-primary" />
      <div className="absolute -bottom-16 -right-16 w-96 h-96 blob-secondary" />

      <header className="flex items-center justify-center h-20 z-10">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-3xl icon-filled">menu_book</span>
          <span className="text-xl font-bold font-jakarta tracking-tight" style={{ background: "linear-gradient(to right,#4648d4,#6b38d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Schlora
          </span>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-5 py-10 z-10">
        <div className="w-full max-w-[440px] flex flex-col gap-6">

          <div className="bg-white rounded-2xl p-8 tinted-shadow border border-slate-100 flex flex-col gap-6">
            <div className="text-center">
              <h1 className="text-3xl font-bold font-jakarta text-on-background">Welcome back</h1>
              <p className="text-sm font-lexend text-on-surface-variant mt-1">Ready for your next learning session?</p>
            </div>

            {error && (
              <div className="p-3 bg-error/10 border border-error/20 rounded-xl flex items-center gap-2">
                <span className="material-symbols-outlined text-error text-[18px]">error</span>
                <p className="text-sm font-lexend text-error">{error}</p>
              </div>
            )}

            <form onSubmit={handleLogin} className="flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold font-lexend text-on-surface ml-1" htmlFor="email">Email address</label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-[20px] group-focus-within:text-primary transition-colors">mail</span>
                  <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="alex@school.edu"
                    className="w-full h-12 pl-11 pr-4 bg-slate-50 border border-slate-200 rounded-xl font-lexend text-sm focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center px-1">
                  <label className="text-sm font-semibold font-lexend text-on-surface" htmlFor="password">Password</label>
                  <button type="button" className="text-xs font-semibold font-lexend text-primary hover:underline">Forgot Password?</button>
                </div>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-[20px] group-focus-within:text-primary transition-colors">lock</span>
                  <input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••"
                    className="w-full h-12 pl-11 pr-4 bg-slate-50 border border-slate-200 rounded-xl font-lexend text-sm focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
                </div>
              </div>

              <button type="submit" disabled={loading}
                className="squishy mt-1 w-full h-14 btn-gradient text-white font-semibold font-lexend text-base rounded-xl flex items-center justify-center gap-2 disabled:opacity-70">
                {loading ? <span className="material-symbols-outlined animate-spin">progress_activity</span> : <>Log in <span className="material-symbols-outlined text-[20px]">arrow_forward</span></>}
              </button>
            </form>

            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-slate-100" />
              <span className="text-xs font-semibold font-lexend text-outline uppercase tracking-wider">or continue with</span>
              <div className="flex-1 h-px bg-slate-100" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button onClick={handleGoogle} className="squishy flex items-center justify-center gap-2 h-12 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 transition-colors font-semibold font-lexend text-sm text-on-surface">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google
              </button>
              <button className="squishy flex items-center justify-center gap-2 h-12 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 transition-colors font-semibold font-lexend text-sm text-on-surface">
                <span className="material-symbols-outlined text-[20px]">phone_iphone</span>
                Phone OTP
              </button>
            </div>
          </div>

          <div className="coach-bubble bg-secondary/5 p-4 rounded-xl border border-secondary/10 flex items-start gap-3">
            <div className="w-9 h-9 bg-secondary-container rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-white text-[18px] icon-filled">smart_toy</span>
            </div>
            <div>
              <p className="text-sm font-semibold font-lexend text-on-surface">Study Tip of the Day</p>
              <p className="text-xs font-lexend text-on-surface-variant mt-0.5 leading-relaxed">&quot;Taking a 5-minute break every 25 minutes helps keep your focus sharp!&quot;</p>
            </div>
          </div>

          <p className="text-center text-sm font-lexend text-on-surface-variant">
            New to Schlora?{" "}
            <Link href="/auth/signup" className="text-primary font-semibold hover:underline">Create an account</Link>
          </p>
        </div>
      </main>

      <footer className="py-5 text-center z-10">
        <p className="text-xs font-lexend text-outline">© 2025 Schlora. Designed for student success.</p>
      </footer>
    </div>
  );
}
