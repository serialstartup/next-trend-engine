import { NextRequest, NextResponse } from "next/server";
import { generateHooks } from "@/lib/actions/ai";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { trend, count = 5 } = body;

    if (!trend || !trend.title) {
      return NextResponse.json(
        { error: "Missing required fields: trend" },
        { status: 400 }
      );
    }

    const result = await generateHooks(trend, count);

    if (result.error) {
      return NextResponse.json(
        { error: result.error },
        { status: 429 }
      );
    }

    return NextResponse.json({ hooks: result.hooks });
  } catch (error) {
    console.error("Error in hooks API:", error);
    return NextResponse.json(
      { error: "Failed to generate hooks" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: "Use POST to generate hook suggestions",
    required_fields: ["trend"],
    trend_fields: ["id", "title", "description", "platform"],
  });
}
