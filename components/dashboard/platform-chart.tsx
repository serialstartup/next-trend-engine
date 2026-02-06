"use client";

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const data = [
  { platform: "TikTok", views: 850000, color: "#ff0050" },
  { platform: "YouTube", views: 620000, color: "#ff0000" },
  { platform: "Instagram", views: 480000, color: "#e1306c" },
  { platform: "Twitter", views: 320000, color: "#1da1f2" },
  { platform: "LinkedIn", views: 180000, color: "#0077b5" },
];

export function PlatformChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-medium">Platform Breakdown</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical">
              <XAxis
                type="number"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                tickFormatter={(value) => `${value >= 1000 ? (value / 1000).toFixed(0) + 'k' : value}`}
              />
              <YAxis
                type="category"
                dataKey="platform"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                width={70}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
                formatter={(value: number | undefined) => [`${((value || 0) / 1000).toFixed(0)}k`, "Views"]}
              />
              <Bar dataKey="views" radius={[0, 4, 4, 0]}>
                {data.map((entry, index) => (
                  <rect key={`bar-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
