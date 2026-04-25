import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient, xpToLevel } from "@/lib/supabase-server";

const XP_AMOUNTS: Record<string, number> = {
  task_completed:  10,
  quiz_completed:  20,
  high_score_bonus: 10,
  session_started:  5,
};

export async function POST(req: NextRequest) {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { reason, xp: overrideXp } = await req.json();
    const xpToAdd = overrideXp ?? XP_AMOUNTS[reason] ?? 5;

    const { data: profile } = await supabase
      .from("student_profiles").select("id").eq("user_id", user.id).single();
    if (!profile) return NextResponse.json({ error: "Profile not found" }, { status: 404 });

    const { data: gamification } = await supabase
      .from("gamification").select("*").eq("student_id", profile.id).single();

    const newXp    = (gamification?.xp_total ?? 0) + xpToAdd;
    const newLevel = xpToLevel(newXp);
    const badges   = gamification?.badges ?? [];

    // Award badges
    if (newXp >= 100   && !badges.includes("first_100_xp"))  badges.push("first_100_xp");
    if (newLevel >= 2  && !badges.includes("level_2"))        badges.push("level_2");
    if (reason === "quiz_completed" && !badges.includes("first_quiz")) badges.push("first_quiz");

    await supabase.from("gamification").upsert({
      student_id: profile.id,
      xp_total:   newXp,
      level:      newLevel,
      badges,
      updated_at: new Date().toISOString(),
    });

    return NextResponse.json({ success: true, xpAdded: xpToAdd, newXp, newLevel });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to award XP" }, { status: 500 });
  }
}
