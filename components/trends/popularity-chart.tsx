"use client";

import { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mockChartData24h, mockChartData7d } from "@/lib/mock-data";

export function PopularityChart() {
  const [range, setRange] = useState<"24h" | "7d">("24h");
  const data = range === "24h" ? mockChartData24h : mockChartData7d;

  const formatLabel = (ts: React.ReactNode) => {
    if (typeof ts !== "string") return String(ts);
    const d = new Date(ts);
    return range === "24h"
      ? d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false })
      : d.toLocaleDateString("en-US", { weekday: "short" });
  };

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between pb-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Popularity over {range === "24h" ? "24H" : "7D"}
          </p>
          <p className="text-3xl font-extrabold">+420%</p>
          <p className="text-sm font-medium text-green-600">
            &uarr; 85% vs yesterday
          </p>
        </div>
        <div className="flex gap-1 rounded-lg border p-0.5">
          <Button
            variant={range === "24h" ? "default" : "ghost"}
            size="sm"
            onClick={() => setRange("24h")}
          >
            24h
          </Button>
          <Button
            variant={range === "7d" ? "default" : "ghost"}
            size="sm"
            onClick={() => setRange("7d")}
          >
            7d
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(221,83%,53%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(221,83%,53%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="timestamp"
                tickFormatter={formatLabel}
                tick={{ fontSize: 12 }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis hide />
              <Tooltip
                labelFormatter={formatLabel}
                formatter={(v) => [v, "Popularity"]}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="hsl(221,83%,53%)"
                strokeWidth={2.5}
                fill="url(#colorValue)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
