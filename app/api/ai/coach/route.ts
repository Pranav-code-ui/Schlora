import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import { coachChat } from "@/lib/claude";

export async function POST(req: NextRequest) {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { messages } = await req.json();

    const { data: profile } = await supabase
      .from("student_profiles")
      .select("name, grade, board")
      .eq("user_id", user.id)
      .single();

    const reply = await coachChat({
      messages,
      studentContext: {
        name:  profile?.name  ?? "Student",
        grade: profile?.grade ?? 9,
        board: profile?.board ?? "CBSE",
      },
    });

    return NextResponse.json({ reply });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Coach unavailable" }, { status: 500 });
  }
}
