import { NextRequest, NextResponse } from "next/server";
import { getFeedback, addFeedback, type FeedbackEntry } from "@/lib/feedback";
import { nanoid } from "nanoid";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ projectSlug: string; mockupSlug: string }> }
) {
  const { projectSlug, mockupSlug } = await params;
  const feedback = await getFeedback(projectSlug, mockupSlug);
  return NextResponse.json(feedback);
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ projectSlug: string; mockupSlug: string }> }
) {
  const { projectSlug, mockupSlug } = await params;
  const body = await request.json();

  const entry: FeedbackEntry = {
    id: nanoid(),
    author: body.author || "Anonymous",
    message: body.message,
    x: body.x,
    y: body.y,
    createdAt: new Date().toISOString(),
  };

  const feedback = await addFeedback(projectSlug, mockupSlug, entry);
  return NextResponse.json(feedback, { status: 201 });
}
