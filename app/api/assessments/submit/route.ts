import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import type { Question } from "@/lib/supabase-server";

export async function POST(req: NextRequest) {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { assessmentId, answers } = await req.json();
    // answers: { q1: "A", q2: "C", ... }

    const { data: profile } = await supabase
      .from("student_profiles").select("id").eq("user_id", user.id).single();
    if (!profile) return NextResponse.json({ error: "Profile not found" }, { status: 404 });

    const { data: assessment } = await supabase
      .from("assessments")
      .select("*")
      .eq("id", assessmentId)
      .eq("student_id", profile.id)
      .single();

    if (!assessment) return NextResponse.json({ error: "Assessment not found" }, { status: 404 });
    if (assessment.submitted_at) return NextResponse.json({ error: "Already submitted" }, { status: 400 });

    const questions = assessment.questions as Question[];
    let score = 0;
    const results = questions.map((q: Question) => {
      const studentAnswer = answers[q.id] as string | undefined;
      const isCorrect = studentAnswer === q.correct;
      if (isCorrect) score++;
      return { questionId: q.id, studentAnswer, correctAnswer: q.correct, isCorrect, explanation: q.explanation };
    });

    const percentage = Math.round((score / questions.length) * 100);

    // Save results
    await supabase.from("assessments").update({
      student_answers: answers,
      score,
      submitted_at: new Date().toISOString(),
    }).eq("id", assessmentId);

    // Award XP
    const xpRewards = [
      { reason: "quiz_completed", xp: 20 },
      ...(percentage >= 80 ? [{ reason: "high_score_bonus", xp: 10 }] : []),
    ];
    for (const reward of xpRewards) {
      await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/gamification/award-xp`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Cookie: req.headers.get("cookie") ?? "" },
        body: JSON.stringify(reward),
      });
    }

    return NextResponse.json({ score, total: questions.length, percentage, results });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to submit assessment" }, { status: 500 });
  }
}
