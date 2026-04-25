import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import { generateStudyPlan } from "@/lib/claude";

export async function POST(req: NextRequest) {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const { name, grade, board, subjects, goals, dailyHours } = body;

    // Save student profile
    const { data: profile, error: profileError } = await supabase
      .from("student_profiles")
      .upsert({ user_id: user.id, name, grade, board, goals, daily_hours: dailyHours, onboarded: true })
      .select()
      .single();

    if (profileError) throw profileError;

    // Generate plan with Claude
    const plan = await generateStudyPlan({ name, grade, board, subjects, goals, dailyHours });

    // Save plan to DB
    await supabase.from("study_plans").insert({ student_id: profile.id, plan_data: plan });

    // Generate today's tasks from Day 1 of the plan
    const today = new Date().toISOString().split("T")[0];
    const day1Tasks = plan.weeks?.[0]?.days?.[0]?.tasks ?? [];
    if (day1Tasks.length > 0) {
      await supabase.from("daily_tasks").insert(
        day1Tasks.map((t: { subject: string; topic: string; duration_minutes?: number }) => ({
          student_id: profile.id,
          topic_name: t.topic,
          subject_name: t.subject,
          date: today,
          status: "pending",
        }))
      );
    }

    return NextResponse.json({ success: true, profileId: profile.id, plan });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to generate plan" }, { status: 500 });
  }
}
