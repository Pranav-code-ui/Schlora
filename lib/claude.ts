import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// ── Shared system prompt ──────────────────────────────────────

const COACH_SYSTEM = `You are Coach Alex, an encouraging AI study coach for school students in grades 6–10.
You explain concepts clearly, use relatable analogies, and always stay positive.
Keep explanations age-appropriate and curriculum-aligned.
Format responses using clear headings, bullet points, and short paragraphs — never walls of text.
Always end with an encouraging note.`;

// ── Explain a topic ───────────────────────────────────────────

export async function explainTopic({
  topic,
  subject,
  grade,
  board,
  style = "simple",
}: {
  topic: string;
  subject: string;
  grade: number;
  board: string;
  style?: "simple" | "detailed" | "example";
}) {
  const styleGuide = {
    simple:   "Use very simple language, short sentences, and bullet points.",
    detailed: "Give a thorough explanation with definitions, rules, and step-by-step reasoning.",
    example:  "Focus on real-world examples and analogies to make the concept click.",
  };

  const message = await anthropic.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 1024,
    system: COACH_SYSTEM,
    messages: [
      {
        role: "user",
        content: `Explain "${topic}" (${subject}, Grade ${grade}, ${board} curriculum). ${styleGuide[style]}`,
      },
    ],
  });

  return (message.content[0] as { text: string }).text;
}

// ── Stream a topic explanation ────────────────────────────────

export async function streamExplainTopic({
  topic, subject, grade, board, style = "simple",
}: {
  topic: string; subject: string; grade: number; board: string; style?: "simple" | "detailed" | "example";
}) {
  const styleGuide = {
    simple:   "Use very simple language, short sentences, and bullet points.",
    detailed: "Give a thorough explanation with definitions, rules, and step-by-step reasoning.",
    example:  "Focus on real-world examples and analogies to make the concept click.",
  };

  return anthropic.messages.stream({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 1024,
    system: COACH_SYSTEM,
    messages: [
      {
        role: "user",
        content: `Explain "${topic}" (${subject}, Grade ${grade}, ${board} curriculum). ${styleGuide[style]}`,
      },
    ],
  });
}

// ── Generate a quiz ───────────────────────────────────────────

export async function generateQuiz({
  topic,
  subject,
  grade,
  board,
  count = 5,
}: {
  topic: string;
  subject: string;
  grade: number;
  board: string;
  count?: number;
}) {
  const message = await anthropic.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 2048,
    system: COACH_SYSTEM,
    messages: [
      {
        role: "user",
        content: `Create ${count} multiple choice questions (MCQ) about "${topic}" for Grade ${grade} ${board} ${subject} students.

Return ONLY valid JSON in this exact format:
{
  "questions": [
    {
      "id": "q1",
      "text": "Question text here?",
      "options": { "A": "Option A", "B": "Option B", "C": "Option C", "D": "Option D" },
      "correct": "A",
      "explanation": "Brief explanation of why A is correct."
    }
  ]
}`,
      },
    ],
  });

  const raw = (message.content[0] as { text: string }).text;
  const jsonMatch = raw.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("Claude did not return valid JSON");
  return JSON.parse(jsonMatch[0]) as { questions: import("./supabase").Question[] };
}

// ── AI Coach chat reply ───────────────────────────────────────

export async function coachChat({
  messages,
  studentContext,
}: {
  messages: Array<{ role: "user" | "assistant"; content: string }>;
  studentContext: { name: string; grade: number; board: string; weakSubjects?: string[] };
}) {
  const context = `Student: ${studentContext.name}, Grade ${studentContext.grade}, ${studentContext.board}.${
    studentContext.weakSubjects?.length
      ? ` Needs help with: ${studentContext.weakSubjects.join(", ")}.`
      : ""
  }`;

  const response = await anthropic.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 512,
    system: `${COACH_SYSTEM}\n\n${context}`,
    messages,
  });

  return (response.content[0] as { text: string }).text;
}

// ── Generate a personalized 30-day study plan ─────────────────

export async function generateStudyPlan({
  name, grade, board, subjects, goals, dailyHours,
}: {
  name: string;
  grade: number;
  board: string;
  subjects: string[];
  goals: string[];
  dailyHours: number;
}) {
  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 4096,
    system: COACH_SYSTEM,
    messages: [
      {
        role: "user",
        content: `Create a 4-week (30-day) study plan for ${name}, Grade ${grade} ${board} student.
Subjects: ${subjects.join(", ")}.
Goals: ${goals.join(", ")}.
Available study time: ${dailyHours} hours per day.

Return ONLY valid JSON:
{
  "weeks": [
    {
      "week": 1,
      "theme": "Week theme",
      "days": [
        {
          "day": 1,
          "date_offset": 0,
          "tasks": [
            { "subject": "Mathematics", "topic": "Number Systems", "duration_minutes": 45 }
          ]
        }
      ]
    }
  ]
}`,
      },
    ],
  });

  const raw = (message.content[0] as { text: string }).text;
  const jsonMatch = raw.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("Claude did not return valid JSON");
  return JSON.parse(jsonMatch[0]);
}

// ── Analyze weak areas ────────────────────────────────────────

export async function analyzeWeakAreas({
  scores,
  grade,
  board,
}: {
  scores: Array<{ subject: string; topic: string; score: number; total: number }>;
  grade: number;
  board: string;
}) {
  const message = await anthropic.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 512,
    system: COACH_SYSTEM,
    messages: [
      {
        role: "user",
        content: `A Grade ${grade} ${board} student has these recent test scores:
${scores.map((s) => `- ${s.subject} / ${s.topic}: ${s.score}/${s.total} (${Math.round((s.score / s.total) * 100)}%)`).join("\n")}

In 2-3 sentences, identify their weakest areas and give one actionable study tip. Be encouraging.`,
      },
    ],
  });

  return (message.content[0] as { text: string }).text;
}
