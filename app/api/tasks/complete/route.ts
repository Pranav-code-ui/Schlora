import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase-server";

// POST /api/tasks/complete — mark a task as completed or skipped
export async function POST(req: NextRequest) {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { taskId, action } = await req.json();
    if (!taskId || !["completed", "skipped"].includes(action)) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const { data: profile } = await supabase
      .from("student_profiles")
      .select("id")
      .eq("user_id", user.id)
      .single();

    if (!profile) return NextResponse.json({ error: "Profile not found" }, { status: 404 });

    // Update task status
    const { error } = await supabase
      .from("daily_tasks")
      .update({
        status: action,
        completed_at: action === "completed" ? new Date().toISOString() : null,
      })
      .eq("id", taskId)
      .eq("student_id", profile.id);

    if (error) throw error;

    // Award XP for completed task
    if (action === "completed") {
      await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/gamification/award-xp`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Cookie: req.headers.get("cookie") ?? "" },
        body: JSON.stringify({ reason: "task_completed", xp: 10 }),
      });

      // Update streak
      await updateStreak(supabase, profile.id);
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to update task" }, { status: 500 });
  }
}

async function updateStreak(supabase: Awaited<ReturnType<typeof import("@/lib/supabase-server").createServerSupabaseClient>>, studentId: string) {
  const today = new Date().toISOString().split("T")[0];
  const { data: gamification } = await supabase
    .from("gamification")
    .select("*")
    .eq("student_id", studentId)
    .single();

  if (!gamification) return;

  const lastActive = gamification.last_active;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split("T")[0];

  let newStreak = gamification.current_streak;
  if (lastActive === yesterdayStr) {
    newStreak = gamification.current_streak + 1;
  } else if (lastActive !== today) {
    newStreak = 1;
  }

  await supabase.from("gamification").update({
    current_streak: newStreak,
    longest_streak: Math.max(newStreak, gamification.longest_streak),
    last_active: today,
    updated_at: new Date().toISOString(),
  }).eq("student_id", studentId);
}
