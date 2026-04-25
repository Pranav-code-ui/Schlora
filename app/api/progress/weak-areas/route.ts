import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import { analyzeWeakAreas } from "@/lib/claude";

export async function GET() {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { data: profile } = await supabase
      .from("student_profiles")
      .select("id, grade, board")
      .eq("user_id", user.id)
      .single();
    if (!profile) return NextResponse.json({ error: "Profile not found" }, { status: 404 });

    const { data: assessments } = await supabase
      .from("assessments")
      .select("subject_name, topic_name, score, total_marks")
      .eq("student_id", profile.id)
      .not("submitted_at", "is", null)
      .order("submitted_at", { ascending: false })
      .limit(20);

    if (!assessments || assessments.length === 0) {
      return NextResponse.json({ analysis: "Complete some quizzes first and I'll identify your weak areas!", scores: [] });
    }

    const scores = assessments.map((a: { subject_name?: string; topic_name?: string; score?: number; total_marks?: number }) => ({
      subject: a.subject_name ?? "",
      topic:   a.topic_name  ?? "",
      score:   a.score       ?? 0,
      total:   a.total_marks ?? 1,
    }));

    const analysis = await analyzeWeakAreas({ scores, grade: profile.grade, board: profile.board });

    return NextResponse.json({ analysis, scores });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to analyze" }, { status: 500 });
  }
}
