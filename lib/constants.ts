import type { Platform, Niche, ContentStyle, Tone, TrendMomentum } from "@/lib/types";

// ── Platform definitions ─────────────────────────────────────────────────────

export const PLATFORMS: Record<Platform, { label: string; icon: string; color: string }> = {
  tiktok:    { label: "TikTok",          icon: "Music",       color: "#000000" },
  instagram: { label: "Instagram Reels", icon: "Instagram",   color: "#E1306C" },
  youtube:   { label: "YouTube Shorts",  icon: "Youtube",     color: "#FF0000" },
  snapchat:  { label: "Snapchat",        icon: "Ghost",       color: "#FFFC00" },
  x:         { label: "X (Twitter)",     icon: "Twitter",     color: "#1DA1F2" },
};

// ── Niche definitions ────────────────────────────────────────────────────────

export const NICHES: Record<Niche, { label: string; icon: string }> = {
  gaming:       { label: "Gaming",       icon: "Gamepad2" },
  finance:      { label: "Finance",      icon: "DollarSign" },
  tech:         { label: "Tech & AI",    icon: "Cpu" },
  fashion:      { label: "Fashion",      icon: "Shirt" },
  lifestyle:    { label: "Lifestyle",    icon: "Heart" },
  cooking:      { label: "Cooking",      icon: "CookingPot" },
  fitness:      { label: "Fitness",      icon: "Dumbbell" },
  travel:       { label: "Travel",       icon: "Plane" },
  productivity: { label: "Productivity", icon: "Target" },
  beauty:       { label: "Beauty",       icon: "Sparkles" },
  sports:       { label: "Sports",       icon: "Trophy" },
  meme:         { label: "Meme",         icon: "Laugh" },
};

// ── Content Style definitions ────────────────────────────────────────────────

export const CONTENT_STYLES: Record<ContentStyle, { label: string; description: string; icon: string }> = {
  faceless:    { label: "Faceless Content",  description: "Stock footage, AI voices, and animations.",              icon: "VideoOff" },
  personality: { label: "Personality Driven", description: "Talking head, vlogs, and personal branding.",           icon: "Users" },
  curator:     { label: "Media Curator",      description: "Repurposing clips, reactions, and commentary.",         icon: "Clapperboard" },
};

// ── Tone definitions ─────────────────────────────────────────────────────────

export const TONES: Record<Tone, { label: string; icon: string }> = {
  high_energy:    { label: "High Energy",    icon: "Zap" },
  educational:    { label: "Educational",    icon: "GraduationCap" },
  sarcastic:      { label: "Sarcastic",      icon: "SmilePlus" },
  professional:   { label: "Professional",   icon: "Briefcase" },
  inspirational:  { label: "Inspirational",  icon: "Flame" },
  controversial:  { label: "Controversial",  icon: "AlertTriangle" },
  relaxed:        { label: "Relaxed",        icon: "Coffee" },
};

// ── Trend Momentum definitions ───────────────────────────────────────────────

export const MOMENTUM_CONFIG: Record<TrendMomentum, { label: string; color: string; bgColor: string }> = {
  early_trend:  { label: "EARLY TREND",  color: "text-green-700",  bgColor: "bg-green-100" },
  rising:       { label: "RISING",       color: "text-blue-700",   bgColor: "bg-blue-100" },
  exploding:    { label: "EXPLODING",    color: "text-orange-700", bgColor: "bg-orange-100" },
  peaking_now:  { label: "PEAKING NOW",  color: "text-purple-700", bgColor: "bg-purple-100" },
  saturated:    { label: "SATURATED",    color: "text-gray-700",   bgColor: "bg-gray-100" },
};

// ── Navigation ───────────────────────────────────────────────────────────────

export const APP_NAV = [
  { label: "Overview",    href: "/dashboard",  icon: "LayoutDashboard" },
  { label: "Trends",      href: "/dashboard",  icon: "TrendingUp" },
  { label: "Audience",    href: "/dashboard",  icon: "Users" },
  { label: "Competitors", href: "/dashboard",  icon: "Swords" },
  { label: "Reports",     href: "/dashboard",  icon: "FileText" },
] as const;
