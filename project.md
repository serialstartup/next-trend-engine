Design a modern, easy-to-understand SaaS web application called “Realtime Trend Engine” for social media content creators.

Target users:
Short-form content creators, faceless content pages, media accounts who post daily on TikTok, Instagram Reels, and YouTube Shorts.

Core goal:
Help users instantly understand what is trending today and guide them to create content fast without thinking.

Design principles:
- Extremely clear information hierarchy
- Modern, minimal, fast-looking UI
- Dashboard must feel like a “control center”
- No clutter, no overwhelming charts
- Every screen should answer “what should I do next?”
- Design must be understandable even to non-technical users

Overall style:
- Clean, modern SaaS aesthetic
- Neutral background (light by default, dark-mode friendly)
- Soft shadows, rounded cards, subtle animations
- Clear typography with strong headings
- Consistent spacing and layout rhythm

Main screens:

1) Dashboard – “Today’s Trends”
- Top header with app name and date (“Trending Today”)
- Filter bar: platform selector (TikTok, Reels, Shorts, X) + niche filters (Sports, Finance, Meme, Gaming, Fitness)
- Grid of “Trend Cards”
  Each card shows:
  - Trend title or topic
  - Platform icon
  - Trend momentum indicator (Rising / Stable / Fading)
  - Trend lifespan indicator using color pills (green = early, yellow = mid, red = late)
  - Short preview text or thumbnail
- Right side panel: “AI Suggestions”
  - 3–5 content ideas generated from today’s trends
  - Clear CTA buttons: “View Trend”, “Create Content”

2) Trend Detail Page
- Trend overview header with clear title
- Growth timeline (simple line or bar, not complex analytics)
- Section: “Why this is trending” (short AI explanation)
- Section: “Hook Ideas”
  - 3 short hook examples for first 3 seconds
- Section: “Content Angles”
  - Cards for different angles (educational, humorous, controversial, hot take)
- Primary CTAs:
  - “Generate Script”
  - “Generate Video”

3) Content Factory
- Script editor with AI-generated text prefilled
- Simple formatting tools
- Section for captions and hashtag suggestions
- Tone selector (funny, serious, energetic)
- Clear progress indicator

4) AI Video Generator
- Simple prompt area
- Preset templates for video styles
- Token usage indicator (visual bar)
- Export format presets (TikTok / Reels / Shorts)
- Clear CTA: “Generate Video”

5) Settings & Onboarding
- Simple onboarding flow asking for:
  - Preferred platforms
  - Preferred niches
- Settings page for content tone and limits

Empty states:
- Friendly onboarding empty states explaining what will appear
- Skeleton loaders instead of blank screens

The entire design must feel:
- Fast
- Action-oriented
- Modern
- Extremely easy to understand

## ------------

TikTok / IG Reels / YT Shorts / X üzerinde son 24 saat trend olan içerikleri toplayıp normalize eden; kullanıcıya trend → hook → senaryo → (opsiyonel) video akışı sunan SaaS.
1. Stack
* Frontend/Fullstack: Next.js (App Router)
* UI: Tailwind CSS + shadcn/ui
* DB/Auth: Supabase
* Scraping: Apify Actors
* AI: LLM API (server-side)
* Jobs: Supabase Cron veya Vercel Cron (MVP), v2: Node worker + queue
2. Mimari kuralları (çok önemli)
Server Components
* Dashboard, Trend list/detail sayfaları default Server Component.
* DB read (Supabase server client) + cache/revalidate burada.
Client Components
* Filtre UI, infinite scroll, modal, editor gibi etkileşimli alanlar.
* Sadece gerektiğinde use client.
Server Actions
* Form submit gibi UI’dan server’a giden “komut” işlemlerinde:
    * trend kaydetme (bookmark),
    * script oluşturma isteği,
    * kullanıcı tercih güncelleme.
Route Handlers (app/api/*)
* Apify run tetikleme, webhook alma
* AI inference endpoints (hooks, angles, script, caption)
* Rate-limit / quota kontrolü
* Webhook doğrulama (varsa)
Kural: Uzun süren işler Route Handler ile job yaratır, UI polling ile job status gösterir.
3. Data Flow
1. Cron job → apify actor run
2. Apify dataset → normalize → Supabase trends, trend_items
3. AI pipeline:
    * trend_summary, decay_score, hooks, angles
4. UI: Dashboard + Trend Detail
4. MVP Screens / Routes
* /auth/* (Supabase auth)
* /dashboard (Today’s trends)
* /trends/[id] (trend detail)
* /factory (script/caption editor)
* /video (video generation – limited)
* /settings (platform/niş tercihi)
* /billing (plan/quota)
5. Supabase Tables (öneri)
* profiles (user preferences, niches, platforms)
* plans (name, limits)
* user_quotas (daily_tokens, used_tokens, reset_at)
* sources (platform, actor_id, params)
* trends (id, topic, niche, decay_score, summary, created_at)
* trend_items (trend_id, platform, url, thumbnail, metrics_json, published_at)
* ai_outputs (entity_type, entity_id, type: hooks/angles/script/caption, content_json)
* jobs (id, type, status, payload_json, result_json, error, created_at)
6. Jobs
* fetch_trends_hourly (cron)
* compute_decay_and_summary (after fetch)
* cleanup_old_trends (weekly)
7. API Endpoints
* POST /api/apify/run (start actor run)
* POST /api/apify/webhook (optional)
* POST /api/ai/hooks
* POST /api/ai/angles
* POST /api/ai/script
* POST /api/ai/captions
8. Kütüphane önerileri
* Auth/DB: @supabase/supabase-js, @supabase/ssr
* UI: shadcn/ui, tailwindcss, lucide-react
* Forms/Validation: react-hook-form, zod, @hookform/resolvers
* Data fetching: Server Components + fetch (cache), client: tanstack/react-query (opsiyonel)
* Charts: recharts (trend growth basit)
* Rate limit: @upstash/ratelimit (opsiyonel), veya basit DB quota
* Queue/Worker (v2): bullmq, ioredis
* Utils: date-fns, nanoid
9. Repo Klasör Yapısı

app/
  (auth)/
  dashboard/
  trends/[id]/
  factory/
  video/
  settings/
  billing/
  api/
    apify/run/
    apify/webhook/
    ai/hooks/
    ai/angles/
    ai/script/
    ai/captions/
components/
  TrendCard.tsx
  FiltersBar.tsx
  DecayPill.tsx
  ScriptEditor.tsx
lib/
  supabase/
  apify/
  ai/
  normalize/
jobs/
  fetchTrends.ts
  computeInsights.ts
supabase/
  migrations/
docs/
  PRD.md
  ROADMAP.md




AI’ye projenin kurulumunu yaptırırken şunu da en alta ekle:
* Next.js App Router kullan.
* app/ altında sayfaları oluştur.
* Varsayılan olarak Server Components; sadece gerekli UI’ları client yap.
* Form submit’leri mümkün olduğunca Server Actions ile yap.
* Dış servis/AI/Apify çağrılarını Route Handlers üzerinden yap.
* Supabase server client kullan (@supabase/ssr).
* shadcn/ui bileşenlerini kur ve Tailwind ile uyumlu tasarla.
* .env.example oluştur (SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, APIFY_TOKEN, AI_API_KEY).
* “job” yaklaşımı: uzun işler jobs tablosu ile takip edilecek; UI polling.

