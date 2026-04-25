import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export async function GET() {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { data: profile } = await supabase
      .from("student_profiles").select("id").eq("user_id", user.id).single();
    if (!profile) return NextResponse.json({ error: "Profile not found" }, { status: 404 });

    const studentId = profile.id;

    // Fetch everything in parallel
    const [tasksRes, sessionsRes, assessmentsRes, gamificationRes] = await Promise.all([
      supabase.from("daily_tasks").select("*").eq("student_id", studentId),
      supabase.from("study_sessions").select("*").eq("student_id", studentId),
      supabase.from("assessments").select("*").eq("student_id", studentId).not("submitted_at", "is", null),
      supabase.from("gamification").select("*").eq("student_id", studentId).single(),
    ]);

    const tasks       = tasksRes.data ?? [];
    const sessions    = sessionsRes.data ?? [];
    const assessments = assessmentsRes.data ?? [];
    const gamification = gamificationRes.data;

    // Compute stats
    const totalStudyMins = sessions.reduce((acc: number, s: { duration_minutes?: number }) => acc + (s.duration_minutes ?? 0), 0);

    // Weekly study (last 7 days)
    const weeklyMins: Record<string, number> = {};
    const now = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      weeklyMins[d.toISOString().split("T")[0]] = 0;
    }
    sessions.forEach((s: { started_at?: string; duration_minutes?: number }) => {
      const day = (s.started_at ?? "").split("T")[0];
      if (weeklyMins[day] !== undefined) weeklyMins[day] += s.duration_minutes ?? 0;
    });

    // Task completion rate
    const completedTasks = tasks.filter((t: { status: string }) => t.status === "completed").length;
    const taskRate = tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0;

    // Subject scores
    const subjectScores: Record<string, { total: number; sum: number; count: number }> = {};
    assessments.forEach((a: { subject_name?: string; score?: number; total_marks?: number }) => {
      if (!a.subject_name) return;
      if (!subjectScores[a.subject_name]) subjectScores[a.subject_name] = { total: 0, sum: 0, count: 0 };
      subjectScores[a.subject_name].sum   += a.score ?? 0;
      subjectScores[a.subject_name].total += a.total_marks ?? 0;
      subjectScores[a.subject_name].count++;
    });

    const subjectAverages = Object.entries(subjectScores).map(([name, s]) => ({
      subject: name,
      avgPct:  s.total > 0 ? Math.round((s.sum / s.total) * 100) : 0,
      testCount: s.count,
    }));

    return NextResponse.json({
      gamification,
      totalStudyMins,
      weeklyMins,
      taskCompletionRate: taskRate,
      totalTasks: tasks.length,
      completedTasks,
      totalAssessments: assessments.length,
      subjectAverages,
      recentAssessments: assessments.slice(-5).reverse(),
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to fetch progress" }, { status: 500 });
  }
}
