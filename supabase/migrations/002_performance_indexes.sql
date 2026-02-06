-- ============================================================================
-- Trend Engine - Performance Optimization Indexes
-- ============================================================================
-- Run this migration to add performance-optimizing indexes
-- ============================================================================

-- 1. Composite indexes for common query patterns
-- ---------------------------------------------------------------------------

-- Trends table: platform + momentum filtering
CREATE INDEX IF NOT EXISTS idx_trends_platform_momentum 
ON public.trends(platform, momentum DESC);

-- Trends table: date-based queries
CREATE INDEX IF NOT EXISTS idx_trends_created_desc 
ON public.trends(created_at DESC);

-- Trends table: growth percent sorting
CREATE INDEX IF NOT EXISTS idx_trends_growth 
ON public.trends(growth_percent DESC);

-- Trends table: niche filtering (GIN index for array)
CREATE INDEX IF NOT EXISTS idx_trends_niches 
ON public.trends USING GIN (niches);

-- 2. Trend Items table: time-series queries
-- ---------------------------------------------------------------------------

-- Trend items: timestamp range queries
CREATE INDEX IF NOT EXISTS idx_trend_items_timestamp 
ON public.trend_items(timestamp DESC);

-- Trend items: compound index for trend + time
CREATE INDEX IF NOT EXISTS idx_trend_items_trend_time 
ON public.trend_items(trend_id, timestamp DESC);

-- 3. AI Outputs table: user trend lookups
-- ---------------------------------------------------------------------------

-- AI outputs: user trend combination
CREATE INDEX IF NOT EXISTS idx_ai_outputs_user_trend 
ON public.ai_outputs(user_id, trend_id, created_at DESC);

-- 4. Bookmarks table: user lookups
-- ---------------------------------------------------------------------------

-- Bookmarks: user trend compound index
CREATE INDEX IF NOT EXISTS idx_bookmarks_user_trend 
ON public.bookmarks(user_id, trend_id);

-- 5. Jobs table: status-based queries
-- ---------------------------------------------------------------------------

-- Jobs: user + status for polling
CREATE INDEX IF NOT EXISTS idx_jobs_user_status 
ON public.jobs(user_id, status, created_at DESC);

-- 6. Partial indexes for common active states
-- ---------------------------------------------------------------------------

-- Active subscriptions only
CREATE INDEX IF NOT EXISTS idx_subscriptions_active 
ON public.subscriptions(customer_id, status) 
WHERE status = 'active';

-- Pending jobs only
CREATE INDEX IF NOT EXISTS idx_jobs_pending 
ON public.jobs(user_id, created_at ASC) 
WHERE status = 'pending';

-- 7. Analyze tables for query planner optimization
-- ---------------------------------------------------------------------------

ANALYZE public.trends;
ANALYZE public.trend_items;
ANALYZE public.ai_outputs;
ANALYZE public.bookmarks;
ANALYZE public.jobs;

-- ============================================================================
-- End of Performance Indexes
-- ============================================================================
