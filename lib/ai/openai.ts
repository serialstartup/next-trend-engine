import OpenAI from "openai";

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Types
export interface HookSuggestion {
  text: string;
  category: "question" | "statement" | "controversial" | "story" | "tip";
  engagementScore: number;
}

export interface ScriptGeneration {
  sections: {
    hook: string;
    body: string;
    callToAction: string;
  };
  estimatedDuration: number;
  talkingPoints: string[];
}

export interface CaptionGeneration {
  text: string;
  hashtags: string[];
  mentions: string[];
  tone: string;
}

export interface TrendAnalysis {
  whyTrending: string;
  keyElements: string[];
  contentAngles: string[];
  bestPractices: string[];
}

// OpenAI API calls
export async function generateHookSuggestions(
  trend: { title: string; description: string; platform: string },
  count: number = 5
): Promise<HookSuggestion[]> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `You are a viral content expert. Generate ${count} compelling hook suggestions for the given trend. 
                    Each hook should be:
                    - Attention-grabbing in the first 3 seconds
                    - Platform-appropriate (${trend.platform})
                    - Designed to increase watch time
                    - Creative but authentic

                    Return JSON array with: text, category (question/statement/controversial/story/tip), and engagementScore (1-10).`,
        },
        {
          role: "user",
          content: `Trend: ${trend.title}\nDescription: ${trend.description}`,
        },
      ],
      response_format: { type: "json_object" },
      temperature: 0.8,
    });

    const content = JSON.parse(response.choices[0]?.message?.content || "{}");
    return content.hooks || content.suggestions || [];
  } catch (error) {
    console.error("Error generating hooks:", error);
    throw new Error("Failed to generate hook suggestions");
  }
}

export async function generateScript(
  hook: string,
  trend: { title: string; description: string; platform: string },
  tone: string = "high_energy",
  duration: number = 60
): Promise<ScriptGeneration> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `You are a professional scriptwriter for viral short-form content. 
                    Create a ${duration}-second script with:
                    - Strong hook (already provided)
                    - Engaging body with value
                    - Clear call-to-action
                    - ${tone} tone

                    Return JSON with: sections (hook, body, callToAction), estimatedDuration, and talkingPoints [].`,
        },
        {
          role: "user",
          content: `Hook: ${hook}\nTrend: ${trend.title}\nDescription: ${trend.description}\nPlatform: ${trend.platform}`,
        },
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
    });

    const content = JSON.parse(response.choices[0]?.message?.content || "{}");
    return {
      sections: content.sections || content,
      estimatedDuration: content.estimatedDuration || duration,
      talkingPoints: content.talkingPoints || [],
    };
  } catch (error) {
    console.error("Error generating script:", error);
    throw new Error("Failed to generate script");
  }
}

export async function generateCaption(
  content: string,
  tone: string = "professional",
  platform: string = "tiktok"
): Promise<CaptionGeneration> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `You are a social media caption expert. Create an engaging caption for ${platform}.
                    Include: caption text, 5-10 relevant hashtags, and any appropriate mentions.
                    
                    Return JSON with: text, hashtags [], mentions [], and tone.`,
        },
        {
          role: "user",
          content: `Content: ${content}\nTone: ${tone}`,
        },
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
    });

    const result = JSON.parse(response.choices[0]?.message?.content || "{}");
    return {
      text: result.text || result.caption || "",
      hashtags: result.hashtags || [],
      mentions: result.mentions || [],
      tone: result.tone || tone,
    };
  } catch (error) {
    console.error("Error generating caption:", error);
    throw new Error("Failed to generate caption");
  }
}

export async function analyzeTrend(
  trend: { title: string; description: string; platform: string }
): Promise<TrendAnalysis> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `You are a trend analyst. Explain why this trend is trending and provide actionable insights.
                    Return JSON with:
                    - whyTrending: Clear explanation
                    - keyElements: [] of what's making it popular
                    - contentAngles: [] of different approaches creators can take
                    - bestPractices: [] of tips for this trend`,
        },
        {
          role: "user",
          content: `Trend: ${trend.title}\nDescription: ${trend.description}\nPlatform: ${trend.platform}`,
        },
      ],
      response_format: { type: "json_object" },
      temperature: 0.5,
    });

    const content = JSON.parse(response.choices[0]?.message?.content || "{}");
    return {
      whyTrending: content.whyTrending || "",
      keyElements: content.keyElements || [],
      contentAngles: content.contentAngles || [],
      bestPractices: content.bestPractices || [],
    };
  } catch (error) {
    console.error("Error analyzing trend:", error);
    throw new Error("Failed to analyze trend");
  }
}

export async function improveContent(
  content: string,
  type: "hook" | "caption" | "script",
  targetTone?: string
): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `You are a viral content editor. Improve the given ${type} to maximize engagement.
                    ${targetTone ? `Target tone: ${targetTone}` : "Keep the original intent."}
                    
                    Return only the improved text, no explanations.`,
        },
        {
          role: "user",
          content: content,
        },
      ],
      temperature: 0.7,
    });

    return response.choices[0]?.message?.content || content;
  } catch (error) {
    console.error("Error improving content:", error);
    throw new Error("Failed to improve content");
  }
}

// Export client for direct use
export { openai };
