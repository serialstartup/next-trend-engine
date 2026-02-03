import { TrendHeader } from "@/components/trends/trend-header";
import { PopularityChart } from "@/components/trends/popularity-chart";
import { WhyTrendingCard } from "@/components/trends/why-trending-card";
import { HookIdeasList } from "@/components/trends/hook-ideas-list";
import { mockTrendDetail } from "@/lib/mock-data";

export default function TrendDetailPage() {
  const trend = mockTrendDetail;

  return (
    <div className="space-y-8">
      <TrendHeader trend={trend} />

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <PopularityChart />
        <WhyTrendingCard />
      </div>

      <HookIdeasList />
    </div>
  );
}
