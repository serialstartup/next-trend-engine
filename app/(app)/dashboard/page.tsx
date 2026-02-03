import { FiltersBar } from "@/components/dashboard/filters-bar";
import { TrendGrid } from "@/components/dashboard/trend-grid";
import { AiSuggestionsPanel } from "@/components/dashboard/ai-suggestions-panel";

export default function DashboardPage() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold tracking-tight">
          Trending Today
        </h1>
        <p className="text-primary font-medium">{today}</p>
      </div>

      <FiltersBar />

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_320px]">
        <TrendGrid />
        <AiSuggestionsPanel />
      </div>
    </div>
  );
}
