import { FiltersBar } from "@/components/dashboard/filters-bar";
import { TrendGrid } from "@/components/dashboard/trend-grid";
import { AiSuggestionsPanel } from "@/components/dashboard/ai-suggestions-panel";
import { StatsGrid } from "@/components/dashboard/stats-cards";
import { TrendChart } from "@/components/dashboard/trend-chart";
import { CategoryChart } from "@/components/dashboard/category-chart";
import { PlatformChart } from "@/components/dashboard/platform-chart";

export default function DashboardPage() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Mock data for charts
  const chartData = [
    { date: "Jan 01", views: 4000, engagement: 2400 },
    { date: "Jan 02", views: 3000, engagement: 1398 },
    { date: "Jan 03", views: 5000, engagement: 3800 },
    { date: "Jan 04", views: 4500, engagement: 2900 },
    { date: "Jan 05", views: 6000, engagement: 4200 },
    { date: "Jan 06", views: 5500, engagement: 3800 },
    { date: "Jan 07", views: 7000, engagement: 5100 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">
          Trending Today
        </h1>
        <p className="text-primary font-medium">{today}</p>
      </div>

      {/* Stats Grid */}
      <StatsGrid />

      {/* Charts Row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <TrendChart data={chartData} title="Weekly Growth" />
        <CategoryChart />
        <PlatformChart />
      </div>

      <FiltersBar />

      <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
        <TrendGrid />
        <AiSuggestionsPanel />
      </div>
    </div>
  );
}
