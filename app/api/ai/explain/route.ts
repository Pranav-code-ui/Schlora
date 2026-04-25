import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import { streamExplainTopic } from "@/lib/claude";

export async function POST(req: NextRequest) {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { topic, subject, grade, board, style } = await req.json();

    // Log session start
    const { data: profile } = await supabase
      .from("student_profiles").select("id").eq("user_id", user.id).single();
    if (profile) {
      await supabase.from("study_sessions").insert({
        student_id:   profile.id,
        topic_name:   topic,
        subject_name: subject,
        started_at:   new Date().toISOString(),
      });
    }

    // Stream Claude response
    const stream = await streamExplainTopic({ topic, subject, grade, board, style });

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        for await (const chunk of stream) {
          if (chunk.type === "content_block_delta" && chunk.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(chunk.delta.text));
          }
        }
        controller.close();
      },
    });

    return new Response(readable, {
      headers: { "Content-Type": "text/plain; charset=utf-8", "X-Content-Type-Options": "nosniff" },
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to explain topic" }, { status: 500 });
  }
}
