import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Income } from "@/models/Income";

export async function GET() {
  await connectDB();
  const items = await Income.find().sort({ date: 1 }).lean();
  return NextResponse.json(items);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  await connectDB();
  const created = await Income.create(body);
  return NextResponse.json(created);
}
