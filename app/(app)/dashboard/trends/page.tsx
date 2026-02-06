import { TrendHeader } from "@/components/trends/trend-header";
import { TrendCard } from "@/components/dashboard/trend-card";
import { HookIdeasList } from "@/components/trends/hook-ideas-list";
import { PopularityChart } from "@/components/trends/popularity-chart";
import { WhyTrendingCard } from "@/components/trends/why-trending-card";
import { AiSuggestionsPanel } from "@/components/dashboard/ai-suggestions-panel";
import { mockTrendDetail, mockTrends } from "@/lib/mock-data";

export default function TrendsPage() {
  const relatedTrends = mockTrends.slice(0, 3);

  return (
    <div>
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold tracking-tight">
          Trend Analysis & Strategy
        </h1>
        <p className="text-muted-foreground mt-1">
          Deep dive into trending topics with AI-powered insights
        </p>
      </div>

      {/* Trend Header with details */}
      <div className="mb-6">
        <TrendHeader trend={mockTrendDetail} />
      </div>

      {/* Two Column Layout */}
      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        {/* Left Column - Trend Details */}
        <div className="space-y-6">
          {/* Popularity Chart */}
          <PopularityChart />

          {/* Hook Ideas */}
          <HookIdeasList />

          {/* Related Trends */}
          <div>
            <h2 className="text-xl font-bold">Related Trends</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedTrends.map((trend) => (
                <TrendCard key={trend.id} trend={trend} />
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Strategy & Recommendations */}
        <div className="space-y-6">
          {/* AI Suggestions Panel */}
          <AiSuggestionsPanel />

          {/* Why Trending Card */}
          <WhyTrendingCard />
        </div>
      </div>
    </div>
  );
}
