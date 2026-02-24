import { NextRequest, NextResponse } from "next/server";
import { openai } from "@/lib/openai";

export async function POST(req: NextRequest) {
  const { goals, timeAvailability, language, halalMode } = await req.json();
  const prompt = `Generate today's actionable task list in JSON: {tasks:[{title,minutes,reason}]}. Goals: ${goals}. Time: ${timeAvailability}. Language: ${language}. Halal mode: ${halalMode}.`;

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    response_format: { type: "json_object" },
    messages: [{ role: "user", content: prompt }]
  });

  return NextResponse.json(JSON.parse(completion.choices[0].message.content || "{\"tasks\":[]}"));
}
