import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export async function GET() {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { data: parentProfile } = await supabase
      .from("parent_profiles").select("id").eq("user_id", user.id).single();
    if (!parentProfile) return NextResponse.json({ error: "Parent profile not found" }, { status: 404 });

    // Get all linked children
    const { data: links } = await supabase
      .from("parent_children")
      .select("student_id, student_profiles(id, name, grade, board, user_id)")
      .eq("parent_id", parentProfile.id);

    const children = (links ?? []).map((l: { student_id: string; student_profiles: unknown }) => l.student_profiles);

    // For each child get today's tasks, gamification, and recent test
    const today = new Date().toISOString().split("T")[0];
    const childDetails = await Promise.all(
      (children as Array<{ id: string; name: string; grade: number; board: string }>).map(async (child) => {
        const [tasksRes, gamRes, testsRes] = await Promise.all([
          supabase.from("daily_tasks").select("status").eq("student_id", child.id).eq("date", today),
          supabase.from("gamification").select("*").eq("student_id", child.id).single(),
          supabase.from("assessments").select("subject_name, score, total_marks, submitted_at")
            .eq("student_id", child.id).not("submitted_at", "is", null)
            .order("submitted_at", { ascending: false }).limit(3),
        ]);

        const tasks = tasksRes.data ?? [];
        const completed = tasks.filter((t: { status: string }) => t.status === "completed").length;

        return {
          ...child,
          todayTasks:       { total: tasks.length, completed },
          gamification:     gamRes.data,
          recentTests:      testsRes.data ?? [],
        };
      })
    );

    return NextResponse.json({ children: childDetails });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to fetch dashboard" }, { status: 500 });
  }
}
