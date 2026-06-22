import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { generateEmail } from "@/lib/ai/generator";
import type { GenerateEmailRequest } from "@/types";

export async function POST(req: NextRequest) {
  try {
    // Auth check
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Parse body
    const body: GenerateEmailRequest = await req.json();
    const { topic, tone, length } = body;

    // Validate
    if (!topic?.trim()) {
      return NextResponse.json({ error: "Topic is required" }, { status: 400 });
    }
    if (!tone || !length) {
      return NextResponse.json({ error: "Tone and length are required" }, { status: 400 });
    }
    if (topic.length > 500) {
      return NextResponse.json({ error: "Topic is too long (max 500 characters)" }, { status: 400 });
    }

    // Generate
    const result = await generateEmail({ topic: topic.trim(), tone, length });

    return NextResponse.json(result);
  } catch (err) {
    console.error("Generate API error:", err);
    return NextResponse.json(
      { error: "Failed to generate email. Please try again." },
      { status: 500 }
    );
  }
}
