// ── Enums ────────────────────────────────────────────────────────────────────

export type Platform = "tiktok" | "instagram" | "youtube" | "snapchat" | "x";

export type Niche =
  | "gaming"
  | "finance"
  | "tech"
  | "fashion"
  | "lifestyle"
  | "cooking"
  | "fitness"
  | "travel"
  | "productivity"
  | "beauty"
  | "sports"
  | "meme";

export type ContentStyle = "faceless" | "personality" | "curator";

export type Tone =
  | "high_energy"
  | "educational"
  | "sarcastic"
  | "professional"
  | "inspirational"
  | "controversial"
  | "relaxed";

export type TrendMomentum =
  | "early_trend"
  | "rising"
  | "exploding"
  | "peaking_now"
  | "saturated";

export type AiOutputType = "hook" | "angle" | "script" | "caption" | "summary";

export type JobStatus = "pending" | "running" | "completed" | "failed";

export type PlanTier = "free" | "creator" | "pro";

// ── Table Types ──────────────────────────────────────────────────────────────

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  platforms: Platform[];
  niches: Niche[];
  content_style: ContentStyle | null;
  tones: Tone[];
  onboarding_completed: boolean;
  plan_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface Plan {
  id: string;
  name: string;
  tier: PlanTier;
  price_monthly: number;
  trend_limit: number;
  ai_credits: number;
  video_tokens: number;
  features: string[];
}

export interface UserQuota {
  id: string;
  user_id: string;
  trends_used: number;
  trends_limit: number;
  ai_credits_used: number;
  ai_credits_limit: number;
  video_tokens_used: number;
  video_tokens_limit: number;
  reset_at: string;
}

export interface Source {
  id: string;
  platform: Platform;
  external_id: string;
  url: string;
  metadata: Record<string, unknown>;
  created_at: string;
}

export interface Trend {
  id: string;
  title: string;
  description: string;
  platform: Platform;
  niches: Niche[];
  momentum: TrendMomentum;
  growth_percent: number;
  thumbnail_url: string | null;
  source_id: string | null;
  decay_score: number;
  created_at: string;
  updated_at: string;
}

export interface TrendItem {
  id: string;
  trend_id: string;
  timestamp: string;
  value: number;
  metric: string;
}

export interface AiOutput {
  id: string;
  trend_id: string;
  user_id: string;
  type: AiOutputType;
  content: string;
  metadata: Record<string, unknown>;
  created_at: string;
}

export interface Job {
  id: string;
  user_id: string;
  type: string;
  status: JobStatus;
  input: Record<string, unknown>;
  result: Record<string, unknown> | null;
  error: string | null;
  created_at: string;
  updated_at: string;
}

export interface Bookmark {
  id: string;
  user_id: string;
  trend_id: string;
  created_at: string;
}
