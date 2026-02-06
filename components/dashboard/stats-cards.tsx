"use client";

import { TrendingUp, TrendingDown, Eye, Heart, MessageCircle, Share2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface StatsCardProps {
  title: string;
  value: string;
  change?: number;
  icon: "views" | "likes" | "comments" | "shares";
  trend?: "up" | "down";
}

const icons = {
  views: Eye,
  likes: Heart,
  comments: MessageCircle,
  shares: Share2,
};

export function StatsCard({ title, value, change, icon, trend = "up" }: StatsCardProps) {
  const Icon = icons[icon];
  const isPositive = trend === "up";

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {change !== undefined && (
          <div className="flex items-center text-xs">
            {isPositive ? (
              <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
            ) : (
              <TrendingDown className="mr-1 h-3 w-3 text-red-500" />
            )}
            <span className={isPositive ? "text-green-500" : "text-red-500"}>
              {isPositive ? "+" : ""}{change}%
            </span>
            <span className="ml-1 text-muted-foreground">vs last week</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function StatsGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatsCard
        title="Total Views"
        value="2.8M"
        change={12.5}
        icon="views"
        trend="up"
      />
      <StatsCard
        title="Engagement Rate"
        value="8.2%"
        change={3.2}
        icon="likes"
        trend="up"
      />
      <StatsCard
        title="Comments"
        value="45.2K"
        change={-2.1}
        icon="comments"
        trend="down"
      />
      <StatsCard
        title="Shares"
        value="12.8K"
        change={8.5}
        icon="shares"
        trend="up"
      />
    </div>
  );
}
