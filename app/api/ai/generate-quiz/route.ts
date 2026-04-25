import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import { generateQuiz } from "@/lib/claude";

export async function POST(req: NextRequest) {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { topic, subject, grade, board, type = "quiz" } = await req.json();

    const { data: profile } = await supabase
      .from("student_profiles").select("id").eq("user_id", user.id).single();
    if (!profile) return NextResponse.json({ error: "Profile not found" }, { status: 404 });

    const countMap = { quiz: 5, test: 20, exam: 50 };
    const count = countMap[type as keyof typeof countMap] ?? 5;

    const { questions } = await generateQuiz({ topic, subject, grade, board, count });

    // Save assessment to DB (without revealing answers)
    const { data: assessment, error } = await supabase
      .from("assessments")
      .insert({
        student_id:   profile.id,
        type,
        subject_name: subject,
        topic_name:   topic,
        questions,
        total_marks:  questions.length,
      })
      .select()
      .single();

    if (error) throw error;

    // Return questions without correct answers (student shouldn't see them yet)
    const safeQuestions = questions.map(({ correct: _correct, explanation: _exp, ...q }) => q);
    return NextResponse.json({ assessmentId: assessment.id, questions: safeQuestions, totalQuestions: questions.length });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to generate quiz" }, { status: 500 });
  }
}
