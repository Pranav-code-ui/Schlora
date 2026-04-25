import { createBrowserClient } from "@supabase/ssr";

// ── Types ─────────────────────────────────────────────────────

export type UserRole = "student" | "parent" | "admin";

export type StudentProfile = {
  id: string;
  user_id: string;
  name: string;
  grade: number;
  board: string;
  goals: string[];
  created_at: string;
};

export type DailyTask = {
  id: string;
  student_id: string;
  topic_id: string;
  date: string;
  status: "pending" | "completed" | "skipped";
  carried_from: string | null;
  completed_at: string | null;
  topic?: { name: string; chapter?: { name: string; subject?: { name: string } } };
};

export type Assessment = {
  id: string;
  student_id: string;
  type: "quiz" | "test" | "exam";
  subject_id: string;
  questions: Question[];
  student_answers: Record<string, string>;
  score: number;
  total_marks: number;
  submitted_at: string | null;
};

export type Question = {
  id: string;
  text: string;
  options: { A: string; B: string; C: string; D: string };
  correct: "A" | "B" | "C" | "D";
  explanation: string;
};

export type Gamification = {
  id: string;
  student_id: string;
  xp_total: number;
  current_streak: number;
  longest_streak: number;
  level: number;
  badges: string[];
};

// ── Whether Supabase is configured ───────────────────────────

export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return !!(url && key && !url.includes("your-project-id"));
}

// ── Browser client — safe to use in "use client" components ───

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://placeholder.supabase.co",
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "placeholder-key"
  );
}

// ── Admin client (bypasses RLS — server-side only) ────────────

export function createAdminClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
}

// ── XP level thresholds ───────────────────────────────────────

export function xpToLevel(xp: number): number {
  const thresholds = [0, 100, 250, 500, 1000, 2000, 4000, 8000];
  return thresholds.findIndex((t, i) => xp < (thresholds[i + 1] ?? Infinity)) + 1;
}
