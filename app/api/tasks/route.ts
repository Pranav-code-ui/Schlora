import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase-server";

// GET /api/tasks — fetch today's tasks for the logged-in student
export async function GET(req: NextRequest) {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { data: profile } = await supabase
      .from("student_profiles")
      .select("id")
      .eq("user_id", user.id)
      .single();

    if (!profile) return NextResponse.json({ error: "Profile not found" }, { status: 404 });

    const dateParam = req.nextUrl.searchParams.get("date");
    const date = dateParam ?? new Date().toISOString().split("T")[0];

    const { data: tasks, error } = await supabase
      .from("daily_tasks")
      .select("*")
      .eq("student_id", profile.id)
      .eq("date", date)
      .order("created_at");

    if (error) throw error;
    return NextResponse.json({ tasks });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to fetch tasks" }, { status: 500 });
  }
}
