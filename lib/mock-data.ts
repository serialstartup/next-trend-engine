import type {
  Trend,
  Profile,
  UserQuota,
  AiOutput,
  TrendItem,
  Plan,
} from "@/lib/types";

// ── Mock Profile ─────────────────────────────────────────────────────────────

export const mockProfile: Profile = {
  id: "user-001",
  email: "alex@example.com",
  full_name: "Alex Rivera",
  avatar_url: null,
  platforms: ["tiktok", "instagram", "youtube"],
  niches: ["gaming", "tech", "finance"],
  content_style: "personality",
  tones: ["high_energy", "professional"],
  onboarding_completed: true,
  plan_id: "plan-pro",
  created_at: "2024-01-01T00:00:00Z",
  updated_at: "2024-01-01T00:00:00Z",
};

// ── Mock Plans ───────────────────────────────────────────────────────────────

export const mockPlans: Plan[] = [
  {
    id: "plan-free",
    name: "Free",
    tier: "free",
    price_monthly: 0,
    trend_limit: 50,
    ai_credits: 10,
    video_tokens: 2,
    features: ["5 trend reports", "Basic AI hooks", "1 platform"],
  },
  {
    id: "plan-creator",
    name: "Creator",
    tier: "creator",
    price_monthly: 19,
    trend_limit: 500,
    ai_credits: 100,
    video_tokens: 20,
    features: ["Unlimited trends", "AI scripts", "3 platforms", "Priority support"],
  },
  {
    id: "plan-pro",
    name: "Creator Pro",
    tier: "pro",
    price_monthly: 49,
    trend_limit: 1000,
    ai_credits: 500,
    video_tokens: 50,
    features: ["Everything in Creator", "Video production", "API access", "Custom prompts", "Team sharing"],
  },
];

// ── Mock Quota ───────────────────────────────────────────────────────────────

export const mockQuota: UserQuota = {
  id: "quota-001",
  user_id: "user-001",
  trends_used: 750,
  trends_limit: 1000,
  ai_credits_used: 36,
  ai_credits_limit: 50,
  video_tokens_used: 36,
  video_tokens_limit: 50,
  reset_at: "2024-11-01T00:00:00Z",
};

// ── Mock Trends ──────────────────────────────────────────────────────────────

export const mockTrends: Trend[] = [
  {
    id: "trend-001",
    title: "Quiet Luxury Fall Fashion",
    description: "High-end minimalist aesthetic focusing on understated luxury pieces. Creators showcase 'old money' style with neutral tones.",
    platform: "tiktok",
    niches: ["fashion", "lifestyle"],
    momentum: "early_trend",
    growth_percent: 124,
    thumbnail_url: "/trend-engine/thumbnails/fashion.jpg",
    source_id: null,
    decay_score: 0.9,
    created_at: "2024-10-23T08:00:00Z",
    updated_at: "2024-10-23T08:00:00Z",
  },
  {
    id: "trend-002",
    title: "Rate Hike Meme Format",
    description: "Users comparing interest rates to everyday situations. Financial literacy meets humor in short-form content.",
    platform: "instagram",
    niches: ["finance", "meme"],
    momentum: "exploding",
    growth_percent: 458,
    thumbnail_url: "/trend-engine/thumbnails/finance.jpg",
    source_id: null,
    decay_score: 0.85,
    created_at: "2024-10-23T06:00:00Z",
    updated_at: "2024-10-23T06:00:00Z",
  },
  {
    id: "trend-003",
    title: "Y2K Retro Gadget Revival",
    description: "Collecting and using vintage 2000s tech like flip phones, early iPods, and retro gaming consoles.",
    platform: "youtube",
    niches: ["tech", "lifestyle"],
    momentum: "early_trend",
    growth_percent: 82,
    thumbnail_url: "/trend-engine/thumbnails/retro.jpg",
    source_id: null,
    decay_score: 0.92,
    created_at: "2024-10-23T07:00:00Z",
    updated_at: "2024-10-23T07:00:00Z",
  },
  {
    id: "trend-004",
    title: "5-Min Gut Health Bowls",
    description: "High-protein, quick prep salads focused on gut health with trending superfoods and aesthetic plating.",
    platform: "tiktok",
    niches: ["cooking", "fitness"],
    momentum: "rising",
    growth_percent: 67,
    thumbnail_url: "/trend-engine/thumbnails/health.jpg",
    source_id: null,
    decay_score: 0.88,
    created_at: "2024-10-23T05:00:00Z",
    updated_at: "2024-10-23T05:00:00Z",
  },
  {
    id: "trend-005",
    title: "AI Voiceover Challenge",
    description: "Creators using uncanny AI voices to narrate mundane daily activities with dramatic flair.",
    platform: "instagram",
    niches: ["tech", "meme"],
    momentum: "exploding",
    growth_percent: 321,
    thumbnail_url: "/trend-engine/thumbnails/ai-voice.jpg",
    source_id: null,
    decay_score: 0.78,
    created_at: "2024-10-23T04:00:00Z",
    updated_at: "2024-10-23T04:00:00Z",
  },
  {
    id: "trend-006",
    title: "Speedrun Logic Shorts",
    description: "Explaining life hacks using gaming speedrun commentary style with timer overlays.",
    platform: "youtube",
    niches: ["gaming", "productivity"],
    momentum: "rising",
    growth_percent: 15,
    thumbnail_url: "/trend-engine/thumbnails/speedrun.jpg",
    source_id: null,
    decay_score: 0.95,
    created_at: "2024-10-23T03:00:00Z",
    updated_at: "2024-10-23T03:00:00Z",
  },
];

// ── Mock Trend Detail (POV trend from mockup) ────────────────────────────────

export const mockTrendDetail: Trend = {
  id: "trend-pov",
  title: "The 'POV: You're a...' Audio Trend",
  description: "Hyper-fast growth in aesthetic vlog and comedy categories.",
  platform: "tiktok",
  niches: ["lifestyle", "meme"],
  momentum: "exploding",
  growth_percent: 420,
  thumbnail_url: null,
  source_id: null,
  decay_score: 0.7,
  created_at: "2024-10-22T00:00:00Z",
  updated_at: "2024-10-23T00:00:00Z",
};

// ── Mock Chart Data ──────────────────────────────────────────────────────────

export const mockChartData24h: TrendItem[] = Array.from({ length: 24 }, (_, i) => ({
  id: `ti-${i}`,
  trend_id: "trend-pov",
  timestamp: new Date(2024, 9, 23, i).toISOString(),
  value: Math.round(20 + i * 3 + Math.sin(i / 3) * 15 + (i > 16 ? (i - 16) * 8 : 0)),
  metric: "popularity",
}));

export const mockChartData7d: TrendItem[] = Array.from({ length: 7 }, (_, i) => ({
  id: `ti-7d-${i}`,
  trend_id: "trend-pov",
  timestamp: new Date(2024, 9, 17 + i).toISOString(),
  value: Math.round(30 + i * 12 + Math.sin(i) * 10),
  metric: "popularity",
}));

// ── Mock AI Outputs ──────────────────────────────────────────────────────────

export const mockHookIdeas: AiOutput[] = [
  {
    id: "ai-001",
    trend_id: "trend-pov",
    user_id: "user-001",
    type: "hook",
    content: '"POV: You finally stopped romanticizing your life and started living it..."',
    metadata: {},
    created_at: "2024-10-23T10:00:00Z",
  },
  {
    id: "ai-002",
    trend_id: "trend-pov",
    user_id: "user-001",
    type: "hook",
    content: '"Show me the moment you realized you were exactly where you\'re meant to be."',
    metadata: {},
    created_at: "2024-10-23T10:01:00Z",
  },
  {
    id: "ai-003",
    trend_id: "trend-pov",
    user_id: "user-001",
    type: "hook",
    content: '"What if I told you the algorithm already knows your next move?"',
    metadata: {},
    created_at: "2024-10-23T10:02:00Z",
  },
];

export const mockAiSuggestions = {
  hookIdea: {
    content: "\"I tried the 'Quiet Luxury' trend but on a $50 budget... here's what happened.\"",
    trendTitle: "Quiet Luxury Fall Fashion",
  },
  formatSwap: {
    content: "Break down the #RateHike meme but apply it to Skincare Products inflation.",
    highlightedTerms: ["#RateHike", "Skincare Products"],
  },
  quickWin: {
    content: "The AI Voiceover trend is peaking in your niche. Use it for a 'Behind the Scenes' vlog today.",
    highlightedTerms: ["AI Voiceover"],
  },
  proTip: "Trends in 'Finance' are peaking between 6PM-8PM EST. Schedule your post for maximum impact.",
};

// ── Mock Script ──────────────────────────────────────────────────────────────

export const mockScript = `[Opening: Fast-paced visual of futuristic skyline]

Hey creators! Ever feel like you're chasing the algorithm?

Well, the AI Revolution 2024 isn't just coming—it's already here. In this video, I'm showing you the TOP 3 tools that are actually saving me 10+ hours a week.

1. Content Factory (Wait until you see the Scripting engine!)
2. TrendHunter Realtime
3. PostScheduler Pro

[Visual: Side-by-side comparison of manual vs AI workflow]

Don't get left behind. If you want my full list of prompts, comment "TRANSFORM" below and I'll DM you the link.

[Outro: Call to action with high-energy music]`;

export const mockCaptions = [
  "AI is changing the game. Are you ready? Check out my latest tips on 2024 workflows!",
  "Stop working harder. Start working smarter. The AI toolkit you NEED for 2024.",
];

export const mockHashtags = [
  "#AItools",
  "#ContentCreator",
  "#2024Trends",
  "#TechTips",
  "#ProductivityHacks",
  "#ShortFormVideo",
];

// ── Mock Why Trending ────────────────────────────────────────────────────────

export const mockWhyTrending =
  'This audio uses "selective nostalgia" and niche relatable scenarios. It\'s viral because creators are using it to showcase high-end lifestyles or specific professional "struggles" that resonate with Gen Z\'s desire for aesthetic documentation of everyday life.';
