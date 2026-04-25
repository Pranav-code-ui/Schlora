import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import { generateQuiz } from "@/lib/claude";

export async function POST(req: NextRequest) {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { studentId, subject, topic, grade, board, type = "quiz" } = await req.json();

    const { data: parentProfile } = await supabase
      .from("parent_profiles").select("id").eq("user_id", user.id).single();
    if (!parentProfile) return NextResponse.json({ error: "Not a parent" }, { status: 403 });

    // Verify this student is linked to this parent
    const { data: link } = await supabase
      .from("parent_children")
      .select("student_id")
      .eq("parent_id", parentProfile.id)
      .eq("student_id", studentId)
      .single();

    if (!link) return NextResponse.json({ error: "Child not linked" }, { status: 403 });

    const countMap = { quiz: 5, test: 20, exam: 50 };
    const count = countMap[type as keyof typeof countMap] ?? 5;

    const { questions } = await generateQuiz({ topic, subject, grade, board, count });

    const { data: assessment } = await supabase
      .from("assessments")
      .insert({
        student_id:   studentId,
        type,
        subject_name: subject,
        topic_name:   topic,
        questions,
        total_marks:  questions.length,
        assigned_by:  parentProfile.id,
      })
      .select()
      .single();

    return NextResponse.json({ success: true, assessmentId: assessment?.id });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to assign test" }, { status: 500 });
  }
}
