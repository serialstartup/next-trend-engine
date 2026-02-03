"use client";

import { TrendCard } from "./trend-card";
import { mockTrends } from "@/lib/mock-data";

export function TrendGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {mockTrends.map((trend) => (
        <TrendCard key={trend.id} trend={trend} />
      ))}
    </div>
  );
}
