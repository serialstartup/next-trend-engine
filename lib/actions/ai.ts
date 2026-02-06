"use server";

import { revalidatePath } from "next/cache";
import { checkQuota, incrementQuota } from "./quota";
import {
  generateHookSuggestions,
  generateScript,
  generateCaption,
  analyzeTrend,
  improveContent,
  type HookSuggestion,
  type ScriptGeneration,
  type CaptionGeneration,
  type TrendAnalysis,
} from "@/lib/ai/openai";
import { createClient } from "@/lib/supabase/server";
import type { AiOutputType } from "@/lib/types";

// AI Generation with quota checking
export async function generateHooks(
  trend: { id: string; title: string; description: string; platform: string },
  count: number = 5
): Promise<{ hooks: HookSuggestion[]; error: string | null }> {
  try {
    // Check quota
    const { hasQuota, remaining } = await checkQuota("ai_credits");
    
    if (!hasQuota) {
      return {
        hooks: [],
        error: `AI credits exhausted. You have ${remaining} credits remaining.`,
      };
    }

    // Generate hooks
    const hooks = await generateHookSuggestions(trend, count);

    // Save to database
    await saveAiOutput(trend.id, "hook", { hooks });

    // Increment quota
    await incrementQuota("ai_credits", Math.ceil(count / 5));

    revalidatePath(`/dashboard/trends/${trend.id}`);
    revalidatePath("/dashboard/trends");

    return { hooks, error: null };
  } catch (error) {
    console.error("Error generating hooks:", error);
    return { hooks: [], error: "Failed to generate hook suggestions" };
  }
}

export async function generateScriptFromHook(
  hook: string,
  trend: { id: string; title: string; description: string; platform: string },
  tone: string = "high_energy",
  duration: number = 60
): Promise<{ script: ScriptGeneration; error: string | null }> {
  try {
    // Check quota
    const { hasQuota, remaining } = await checkQuota("ai_credits");
    
    if (!hasQuota) {
      return {
        script: { sections: { hook: "", body: "", callToAction: "" }, estimatedDuration: 0, talkingPoints: [] },
        error: `AI credits exhausted. You have ${remaining} credits remaining.`,
      };
    }

    // Generate script
    const script = await generateScript(hook, trend, tone, duration);

    // Save to database
    await saveAiOutput(trend.id, "script", script as unknown as Record<string, unknown>);

    // Increment quota
    await incrementQuota("ai_credits", 1);

    revalidatePath(`/dashboard/trends/${trend.id}`);
    revalidatePath("/factory");

    return { script, error: null };
  } catch (error) {
    console.error("Error generating script:", error);
    return {
      script: { sections: { hook: "", body: "", callToAction: "" }, estimatedDuration: 0, talkingPoints: [] },
      error: "Failed to generate script",
    };
  }
}

export async function generateCaptions(
  content: string,
  tone: string = "professional",
  platform: string = "tiktok"
): Promise<{ caption: CaptionGeneration; error: string | null }> {
  try {
    // Check quota
    const { hasQuota, remaining } = await checkQuota("ai_credits");
    
    if (!hasQuota) {
      return {
        caption: { text: "", hashtags: [], mentions: [], tone: "" },
        error: `AI credits exhausted. You have ${remaining} credits remaining.`,
      };
    }

    // Generate caption
    const caption = await generateCaption(content, tone, platform);

    // Increment quota
    await incrementQuota("ai_credits", 1);

    return { caption, error: null };
  } catch (error) {
    console.error("Error generating caption:", error);
    return {
      caption: { text: "", hashtags: [], mentions: [], tone: "" },
      error: "Failed to generate caption",
    };
  }
}

export async function analyzeTrendData(
  trend: { id: string; title: string; description: string; platform: string }
): Promise<{ analysis: TrendAnalysis; error: string | null }> {
  try {
    // Check quota
    const { hasQuota, remaining } = await checkQuota("ai_credits");
    
    if (!hasQuota) {
      return {
        analysis: { whyTrending: "", keyElements: [], contentAngles: [], bestPractices: [] },
        error: `AI credits exhausted. You have ${remaining} credits remaining.`,
      };
    }

    // Analyze trend
    const analysis = await analyzeTrend(trend);

    // Save to database
    await saveAiOutput(trend.id, "summary", analysis as unknown as Record<string, unknown>);

    // Increment quota
    await incrementQuota("ai_credits", 1);

    revalidatePath(`/dashboard/trends/${trend.id}`);

    return { analysis, error: null };
  } catch (error) {
    console.error("Error analyzing trend:", error);
    return {
      analysis: { whyTrending: "", keyElements: [], contentAngles: [], bestPractices: [] },
      error: "Failed to analyze trend",
    };
  }
}

export async function improveHook(
  hook: string,
  trendId: string
): Promise<{ improved: string; error: string | null }> {
  try {
    const { hasQuota, remaining } = await checkQuota("ai_credits");
    
    if (!hasQuota) {
      return { improved: hook, error: `AI credits exhausted. ${remaining} remaining.` };
    }

    const improved = await improveContent(hook, "hook");
    await incrementQuota("ai_credits", 1);

    return { improved, error: null };
  } catch (error) {
    console.error("Error improving hook:", error);
    return { improved: hook, error: "Failed to improve hook" };
  }
}

export async function improveCaption(
  caption: string,
  tone?: string
): Promise<{ improved: string; error: string | null }> {
  try {
    const { hasQuota, remaining } = await checkQuota("ai_credits");
    
    if (!hasQuota) {
      return { improved: caption, error: `AI credits exhausted. ${remaining} remaining.` };
    }

    const improved = await improveContent(caption, "caption", tone);
    await incrementQuota("ai_credits", 1);

    return { improved, error: null };
  } catch (error) {
    console.error("Error improving caption:", error);
    return { improved: caption, error: "Failed to improve caption" };
  }
}

// Helper function to save AI output to database
async function saveAiOutput(
  trendId: string,
  type: AiOutputType,
  content: Record<string, unknown>
) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) return;

    await supabase.from("ai_outputs").insert({
      trend_id: trendId,
      user_id: user.id,
      type,
      content: JSON.stringify(content),
      metadata: {},
    });
  } catch (error) {
    console.error("Error saving AI output:", error);
  }
}

// Get user's AI output history
export async function getAiHistory(trendId?: string) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) return { data: null, error: "Not authenticated" };

    let query = supabase
      .from("ai_outputs")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(50);

    if (trendId) {
      query = query.eq("trend_id", trendId);
    }

    const { data, error } = await query;

    if (error) {
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error) {
    console.error("Error fetching AI history:", error);
    return { data: null, error: "Failed to fetch history" };
  }
}
