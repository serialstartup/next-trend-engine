import { NextRequest, NextResponse } from "next/server";
import { generateCaptions } from "@/lib/actions/ai";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { content, tone = "professional", platform = "tiktok" } = body;

    if (!content) {
      return NextResponse.json(
        { error: "Missing required field: content" },
        { status: 400 }
      );
    }

    const result = await generateCaptions(content, tone, platform);

    if (result.error) {
      return NextResponse.json(
        { error: result.error },
        { status: 429 }
      );
    }

    return NextResponse.json({ caption: result.caption });
  } catch (error) {
    console.error("Error in caption API:", error);
    return NextResponse.json(
      { error: "Failed to generate caption" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: "Use POST to generate captions",
    required_fields: ["content"],
    optional_fields: ["tone", "platform"],
    tones: ["professional", "high_energy", "sarcastic", "educational", "relaxed"],
    platforms: ["tiktok", "instagram", "youtube"],
  });
}
