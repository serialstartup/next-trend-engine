# 🚀 Phase 5: Performance Optimization

## 📋 Task List

### 5.1 Caching Strategy Implementation

#### 5.1.1 Install React Query
```bash
pnpm add @tanstack/react-query @tanstack/react-query-devtools
```

#### 5.1.2 Create Query Provider
```typescript
// lib/providers/query-provider.tsx
"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000, // 1 minute
            gcTime: 5 * 60 * 1000, // 5 minutes
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
```

#### 5.1.3 Add Provider to Layout
```typescript
// app/layout.tsx (or app/providers.tsx)
import { QueryProvider } from "@/lib/providers/query-provider";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
```

---

### 5.2 Next.js Caching

#### 5.2.1 Create Cached Data Fetching Utilities
```typescript
// lib/hooks/use-cached-data.ts
import { unstable_cache } from "next/cache";

// Cache trend data fetching
export const getCachedTrends = unstable_cache(
  async (platform?: string) => {
    const { data } = await supabase
      .from("trends")
      .select("*")
      .eq("platform", platform ?? "tiktok")
      .order("created_at", { ascending: false })
      .limit(20);
    return data;
  },
  ["trends"],
  { revalidate: 300 } // 5 minutes
);

// Cache user data
export const getCachedUserData = unstable_cache(
  async (userId: string) => {
    const [{ data: profile }, { data: quota }] = await Promise.all([
      supabase.from("profiles").select("*").eq("id", userId).single(),
      supabase.from("user_quotas").select("*").eq("user_id", userId).single(),
    ]);
    return { profile, quota };
  },
  ["user-data"],
  { revalidate: 60 } // 1 minute
);
```

---

### 5.3 Loading States & Suspense

#### 5.3.1 Create Loading Skeletons
```typescript
// app/(app)/dashboard/loading.tsx
import { DashboardSkeleton } from "@/components/dashboard/dashboard-skeleton";

export default function Loading() {
  return <DashboardSkeleton />;
}
```

#### 5.3.2 Create Dashboard Skeleton
```typescript
// components/dashboard/dashboard-skeleton.tsx
export function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      {/* Header skeleton */}
      <div className="space-y-2">
        <div className="h-8 w-48 animate-pulse rounded bg-muted" />
        <div className="h-4 w-32 animate-pulse rounded bg-muted" />
      </div>

      {/* Filters skeleton */}
      <div className="h-10 w-full animate-pulse rounded bg-muted" />

      {/* Grid skeleton */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-48 animate-pulse rounded-xl bg-muted" />
        ))}
      </div>
    </div>
  );
}
```

---

### 5.4 Image Optimization

#### 5.4.1 Update Next.js Config
```typescript
// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.supabase.co",
      },
      {
        protocol: "https",
        hostname: "*.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "*.amazonaws.com",
      },
    ],
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    minimumCacheTTL: 31536000, // 1 year
  },
};

export default nextConfig;
```

#### 5.4.2 Update TrendCard to use next/image
```typescript
// components/dashboard/trend-card.tsx
import Image from "next/image";
import { cn } from "@/lib/utils";

interface TrendCardProps {
  trend: Trend;
  className?: string;
}

export function TrendCard({ trend, className }: TrendCardProps) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      {trend.thumbnail_url && (
        <Image
          src={trend.thumbnail_url}
          alt={trend.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
          placeholder="blur"
          blurDataURL="data:image/png;base64,..." // Generate blur hash
        />
      )}
      {/* ... rest of component */}
    </div>
  );
}
```

---

### 5.5 Bundle Optimization

#### 5.5.1 Analyze Bundle
```bash
pnpm add -D @next/bundle-analyzer
```

```typescript
// next.config.ts
import bundleAnalyzer from "@next/bundle-analyzer";

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

export default withBundleAnalyzer({
  // ... other config
});
```

#### 5.5.2 Dynamic Imports
```typescript
// components/dashboard/trend-grid.tsx
import dynamic from "next/dynamic";
import { TrendCardSkeleton } from "./trend-card-skeleton";

const TrendCard = dynamic(() => import("./trend-card"), {
  loading: () => <TrendCardSkeleton />,
  ssr: true,
});

export function TrendGrid({ trends }: { trends: Trend[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {trends.map((trend) => (
        <TrendCard key={trend.id} trend={trend} />
      ))}
    </div>
  );
}
```

---

### 5.6 Component Memoization

#### 5.6.1 Memoize TrendCard
```typescript
// components/dashboard/trend-card.tsx
import { memo } from "react";

interface TrendCardProps {
  trend: Trend;
  onClick?: () => void;
  className?: string;
}

export const TrendCard = memo(function TrendCard({
  trend,
  onClick,
  className,
}: TrendCardProps) {
  return (
    <div className={cn("...", className)} onClick={onClick}>
      {/* Card content */}
    </div>
  );
});
```

#### 5.6.2 Add useMemo for expensive computations
```typescript
// components/dashboard/analytics-chart.tsx
"use client";

import { useMemo } from "react";

export function AnalyticsChart({ data }: { data: AnalyticsData[] }) {
  const processedData = useMemo(() => {
    return data.map((item) => ({
      ...item,
      normalized: item.value / item.maxValue,
      trend: item.value > item.previous ? "up" : "down",
    }));
  }, [data]);

  return <Chart data={processedData} />;
}
```

---

### 5.7 Font Optimization

#### 5.7.1 Optimize Font Loading
```typescript
// app/layout.tsx
import { Inter } from "next/font/google";
import localFont from "next/font/local";

// Use only Inter (remove Geist)
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  preload: true,
  fallback: ["system-ui", "sans-serif"],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
```

---

### 5.8 API Route Optimization

#### 5.8.1 Add Rate Limiting
```typescript
// lib/rate-limit.ts
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(100, "1 m"),
});

export async function rateLimit(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "127.0.0.1";
  const { success } = await ratelimit.limit(ip);
  
  if (!success) {
    throw new Error("Rate limit exceeded");
  }
}
```

#### 5.8.2 Use in API Routes
```typescript
// app/api/trends/route.ts
import { rateLimit } from "@/lib/rate-limit";

export async function GET(request: Request) {
  await rateLimit(request);
  // ... existing code
}
```

---

### 5.9 Database Query Optimization

#### 5.9.1 Add Composite Indexes
```sql
-- migrations/add-perf-indexes.sql
CREATE INDEX idx_trends_platform_momentum ON public.trends(platform, momentum);
CREATE INDEX idx_trends_created ON public.trends(created_at DESC);
CREATE INDEX idx_trend_items_trend_time ON public.trend_items(trend_id, timestamp DESC);
```

#### 5.9.2 Optimize N+1 Queries
```typescript
// lib/actions/trends.ts
export async function getTrendsWithRelations() {
  const supabase = await createClient();
  
  // Use select with relationships
  const { data, error } = await supabase
    .from("trends")
    .select(`
      *,
      source:source_id (*),
      bookmarks!left (count)
    `)
    .order("created_at", { ascending: false })
    .limit(20);

  return { data, error };
}
```

---

### 5.10 Performance Monitoring

#### 5.10.1 Add Web Vitals Tracking
```typescript
// components/analytics/web-vitals.tsx
"use client";

import { useEffect } from "react";

export function WebVitals() {
  useEffect(() => {
    // Core Web Vitals are automatically tracked by Next.js
    // But we can add custom analytics
    
    const trackMetric = (name: string, value: number) => {
      // Send to analytics service
      console.log(`${name}: ${value}`);
    };

    // Listen for CWV updates
    if ("next" in window) {
      window.addEventListener("next-route-change-complete", () => {
        const fcp = performance.getEntriesByType("paint").find(
          (entry) => entry.name === "first-contentful-paint"
        );
        if (fcp) {
          trackMetric("FCP", fcp.startTime);
        }
      });
    }
  }, []);

  return null;
}
```

---

## 📦 Dependencies to Add

```json
{
  "@tanstack/react-query": "^5.0.0",
  "@tanstack/react-query-devtools": "^5.0.0",
  "@next/bundle-analyzer": "^14.0.0",
  "@upstash/ratelimit": "^1.0.0",
  "@upstash/redis": "^1.0.0",
  "sharp": "^0.33.0"
}
```

---

## ⏱️ Estimated Time

| Task | Time |
|------|------|
| React Query Setup | 2 hours |
| Caching Implementation | 3 hours |
| Loading States | 1 hour |
| Image Optimization | 2 hours |
| Bundle Analysis | 1 hour |
| Component Memoization | 2 hours |
| Font Optimization | 30 min |
| Rate Limiting | 2 hours |
| Database Optimization | 2 hours |

**Total: ~16 hours**

---

## ✅ Success Criteria

After Phase 5:

- [ ] LCP < 2.5s
- [ ] FID < 100ms
- [ ] CLS < 0.1
- [ ] Bundle size < 150KB (gzip)
- [ ] TTFB < 400ms
- [ ] API response time < 200ms
- [ ] 80% test coverage
