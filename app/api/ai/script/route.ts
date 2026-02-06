import { NextRequest, NextResponse } from "next/server";
import { generateScriptFromHook } from "@/lib/actions/ai";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { hook, trend, tone = "high_energy", duration = 60 } = body;

    if (!hook || !trend) {
      return NextResponse.json(
        { error: "Missing required fields: hook, trend" },
        { status: 400 }
      );
    }

    const result = await generateScriptFromHook(hook, trend, tone, duration);

    if (result.error) {
      return NextResponse.json(
        { error: result.error },
        { status: 429 }
      );
    }

    return NextResponse.json({ script: result.script });
  } catch (error) {
    console.error("Error in script API:", error);
    return NextResponse.json(
      { error: "Failed to generate script" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: "Use POST to generate scripts",
    required_fields: ["hook", "trend"],
    optional_fields: ["tone", "duration"],
    tones: ["high_energy", "professional", "sarcastic", "educational", "relaxed"],
  });
}
