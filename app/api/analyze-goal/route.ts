import { NextRequest, NextResponse } from "next/server";
import { openai } from "@/lib/openai";

export async function POST(req: NextRequest) {
  const { goal, skills, budget, timeAvailability, halalMode, language } = await req.json();

  const prompt = `Analyze this user goal and return JSON with keys: summary, opportunities, risks, firstSteps.
Goal: ${goal}
Skills: ${skills}
Budget: ${budget}
Time: ${timeAvailability}
Halal mode: ${halalMode}
Language: ${language}`;

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    response_format: { type: "json_object" },
    messages: [{ role: "user", content: prompt }]
  });

  const result = completion.choices[0]?.message?.content || "{}";
  return NextResponse.json(JSON.parse(result));
}
