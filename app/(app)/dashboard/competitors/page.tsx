"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  TrendingUp,
  TrendingDown,
  Users,
  Heart,
  MessageCircle,
  Eye,
  BarChart3,
  Activity,
  Filter,
  Download,
  ExternalLink,
  Zap,
  Calendar,
} from "lucide-react";

// Mock competitor data
const competitors = [
  {
    id: 1,
    username: "@techguru",
    name: "Tech Guru",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=techguru",
    followers: 1250000,
    followersGrowth: 8.5,
    engagementRate: 4.2,
    engagementGrowth: 0.5,
    postsPerWeek: 12,
    avgLikes: 45000,
    avgComments: 3200,
    platforms: ["instagram", "tiktok", "youtube"],
  },
  {
    id: 2,
    username: "@lifestyle_emma",
    name: "Emma Lifestyle",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emma",
    followers: 890000,
    followersGrowth: 12.3,
    engagementRate: 5.8,
    engagementGrowth: 1.2,
    postsPerWeek: 8,
    avgLikes: 38000,
    avgComments: 4500,
    platforms: ["instagram", "tiktok"],
  },
  {
    id: 3,
    username: "@fitness_mike",
    name: "Mike Fitness",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=mike",
    followers: 2100000,
    followersGrowth: 5.2,
    engagementRate: 3.1,
    engagementGrowth: -0.3,
    postsPerWeek: 15,
    avgLikes: 62000,
    avgComments: 2100,
    platforms: ["instagram", "youtube", "tiktok"],
  },
  {
    id: 4,
    username: "@foodie_sarah",
    name: "Sarah Cooking",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah",
    followers: 650000,
    followersGrowth: 15.8,
    engagementRate: 6.5,
    engagementGrowth: 2.1,
    postsPerWeek: 10,
    avgLikes: 28000,
    avgComments: 3800,
    platforms: ["instagram", "youtube", "tiktok"],
  },
];

// Competitor activity feed
const activityFeed = [
  {
    id: 1,
    competitor: "@techguru",
    action: "Posted new video",
    content: "iPhone 16 Pro Review - Full Breakdown",
    timestamp: "2 hours ago",
    engagement: "125K likes",
  },
  {
    id: 2,
    competitor: "@lifestyle_emma",
    action: "Went viral",
    content: "Morning routine that's changing lives",
    timestamp: "5 hours ago",
    engagement: "890K views",
  },
  {
    id: 3,
    competitor: "@fitness_mike",
    action: "Started collaboration",
    content: "Partnered with @proteinbrand",
    timestamp: "8 hours ago",
    engagement: "45K likes",
  },
  {
    id: 4,
    competitor: "@foodie_sarah",
    action: "Posted new recipe",
    content: "Viral pasta recipe - 10 min prep",
    timestamp: "1 day ago",
    engagement: "320K views",
  },
];

// Best performing content
const bestContent = [
  {
    id: 1,
    competitor: "@fitness_mike",
    title: "30 Day Transformation Challenge",
    platform: "youtube",
    views: 5200000,
    likes: 340000,
    comments: 18000,
    shares: 45000,
  },
  {
    id: 2,
    competitor: "@lifestyle_emma",
    title: "Get Ready With Me - Sunday",
    platform: "tiktok",
    views: 2100000,
    likes: 180000,
    comments: 12000,
    shares: 8900,
  },
  {
    id: 3,
    competitor: "@techguru",
    title: "Best Apps for Productivity",
    platform: "instagram",
    views: 890000,
    likes: 78000,
    comments: 5600,
    shares: 3200,
  },
  {
    id: 4,
    competitor: "@foodie_sarah",
    title: "Easy Ramen Recipe",
    platform: "tiktok",
    views: 4500000,
    likes: 290000,
    comments: 15000,
    shares: 28000,
  },
];

// Comparison chart data
const chartData = {
  followers: [
    { name: "@fitness_mike", value: 2100000 },
    { name: "@techguru", value: 1250000 },
    { name: "@lifestyle_emma", value: 890000 },
    { name: "@foodie_sarah", value: 650000 },
  ],
  engagement: [
    { name: "@foodie_sarah", value: 6.5 },
    { name: "@lifestyle_emma", value: 5.8 },
    { name: "@techguru", value: 4.2 },
    { name: "@fitness_mike", value: 3.1 },
  ],
  postsPerWeek: [
    { name: "@fitness_mike", value: 15 },
    { name: "@techguru", value: 12 },
    { name: "@foodie_sarah", value: 10 },
    { name: "@lifestyle_emma", value: 8 },
  ],
};

const platforms = ["All", "Instagram", "TikTok", "YouTube"];

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M";
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + "K";
  }
  return num.toString();
}

function StatCard({
  title,
  value,
  change,
  icon: Icon,
}: {
  title: string;
  value: string | number;
  change: number;
  icon: typeof Users;
}) {
  const isPositive = change >= 0;

  return (
    <Card>
      <CardContent className="pt-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold mt-1">{value}</p>
          </div>
          <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
            <Icon className="h-5 w-5" />
          </div>
        </div>
        <div className="flex items-center mt-2">
          {isPositive ? (
            <TrendingUp className="h-4 w-4 text-emerald-500" />
          ) : (
            <TrendingDown className="h-4 w-4 text-red-500" />
          )}
          <span
            className={`text-xs font-medium ml-1 ${
              isPositive ? "text-emerald-500" : "text-red-500"
            }`}
          >
            {isPositive ? "+" : ""}
            {change}%
          </span>
          <span className="text-xs text-muted-foreground ml-1">vs last month</span>
        </div>
      </CardContent>
    </Card>
  );
}

function CompetitorCard({ competitor }: { competitor: typeof competitors[0] }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar size="lg">
              <AvatarImage src={competitor.avatar} alt={competitor.name} />
              <AvatarFallback>{competitor.name[0]}</AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-base">{competitor.name}</CardTitle>
              <CardDescription>{competitor.username}</CardDescription>
            </div>
          </div>
          <Button variant="ghost" size="icon-xs">
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2 mb-4">
          {competitor.platforms.map((platform) => (
            <Badge key={platform} variant="secondary" className="text-xs">
              {platform}
            </Badge>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-muted-foreground">Followers</p>
            <p className="text-lg font-semibold">
              {formatNumber(competitor.followers)}
            </p>
            <div className="flex items-center">
              {competitor.followersGrowth >= 0 ? (
                <TrendingUp className="h-3 w-3 text-emerald-500" />
              ) : (
                <TrendingDown className="h-3 w-3 text-red-500" />
              )}
              <span
                className={`text-xs ${
                  competitor.followersGrowth >= 0
                    ? "text-emerald-500"
                    : "text-red-500"
                }`}
              >
                {competitor.followersGrowth >= 0 ? "+" : ""}
                {competitor.followersGrowth}%
              </span>
            </div>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Engagement</p>
            <p className="text-lg font-semibold">
              {competitor.engagementRate}%
            </p>
            <div className="flex items-center">
              {competitor.engagementGrowth >= 0 ? (
                <TrendingUp className="h-3 w-3 text-emerald-500" />
              ) : (
                <TrendingDown className="h-3 w-3 text-red-500" />
              )}
              <span
                className={`text-xs ${
                  competitor.engagementGrowth >= 0
                    ? "text-emerald-500"
                    : "text-red-500"
                }`}
              >
                {competitor.engagementGrowth >= 0 ? "+" : ""}
                {competitor.engagementGrowth}%
              </span>
            </div>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Avg. Likes</p>
            <p className="text-lg font-semibold">
              {formatNumber(competitor.avgLikes)}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Posts/Week</p>
            <p className="text-lg font-semibold">{competitor.postsPerWeek}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ComparisonChart({
  title,
  data,
}: {
  title: string;
  data: { name: string; value: number }[];
}) {
  const maxValue = Math.max(...data.map((d) => d.value));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {data.map((item, index) => (
            <div key={index} className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">{item.name}</span>
                <span className="text-muted-foreground">
                  {typeof item.value === "number" && item.value > 1000000
                    ? formatNumber(item.value)
                    : item.value + (title === "Engagement Rate" ? "%" : "")}
                </span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all"
                  style={{
                    width: `${(item.value / maxValue) * 100}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function ActivityItem({ activity }: { activity: typeof activityFeed[0] }) {
  return (
    <div className="flex items-start gap-3 pb-3 border-b last:border-0 last:pb-0">
      <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
        <Activity className="h-4 w-4 text-muted-foreground" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm">
          <span className="font-medium">{activity.competitor}</span>{" "}
          <span className="text-muted-foreground">{activity.action}</span>
        </p>
        <p className="text-sm font-medium truncate">{activity.content}</p>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs text-muted-foreground">
            {activity.timestamp}
          </span>
          <span className="text-xs bg-muted px-1.5 py-0.5 rounded">
            {activity.engagement}
          </span>
        </div>
      </div>
    </div>
  );
}

function ContentItem({ content }: { content: typeof bestContent[0] }) {
  const platformColors: Record<string, string> = {
    instagram: "bg-pink-500",
    tiktok: "bg-black",
    youtube: "bg-red-500",
  };

  return (
    <div className="flex items-center gap-3 pb-3 border-b last:border-0 last:pb-0">
      <div
        className={`h-10 w-10 rounded-lg ${
          platformColors[content.platform] || "bg-muted"
        } flex items-center justify-center text-white text-xs font-bold`}
      >
        {content.platform[0].toUpperCase()}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{content.title}</p>
        <p className="text-xs text-muted-foreground">{content.competitor}</p>
      </div>
      <div className="text-right flex-shrink-0">
        <p className="text-sm font-semibold">{formatNumber(content.views)}</p>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Heart className="h-3 w-3" />
          {formatNumber(content.likes)}
        </div>
      </div>
    </div>
  );
}

export default function CompetitorsPage() {
  const [activePlatform, setActivePlatform] = useState("All");

  return (
    <div>
      {/* Page Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              Competitor Analysis
            </h1>
            <p className="text-muted-foreground mt-1">
              Track and analyze your competitors&apos; performance across platforms
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
            <Button size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Platform Filters */}
      <div className="mb-6">
        <Tabs value={activePlatform} onValueChange={setActivePlatform}>
          <TabsList>
            {platforms.map((platform) => (
              <TabsTrigger key={platform} value={platform}>
                {platform}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
        <StatCard
          title="Total Competitors"
          value="4"
          change={0}
          icon={Users}
        />
        <StatCard
          title="Avg. Engagement"
          value="4.9%"
          change={0.8}
          icon={Heart}
        />
        <StatCard
          title="Combined Followers"
          value="4.9M"
          change={10.4}
          icon={BarChart3}
        />
        <StatCard
          title="Weekly Posts"
          value="45"
          change={5.2}
          icon={Calendar}
        />
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - Competitor Cards & Charts */}
        <div className="lg:col-span-2 space-y-6">
          {/* Competitor Cards */}
          <div>
            <h2 className="text-xl font-bold mb-4">Competitors</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {competitors.map((competitor) => (
                <CompetitorCard key={competitor.id} competitor={competitor} />
              ))}
            </div>
          </div>

          {/* Comparison Charts */}
          <div className="grid gap-4 md:grid-cols-3">
            <ComparisonChart title="Followers" data={chartData.followers} />
            <ComparisonChart
              title="Engagement Rate"
              data={chartData.engagement}
            />
            <ComparisonChart
              title="Posts Per Week"
              data={chartData.postsPerWeek}
            />
          </div>

          {/* Best Performing Content */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Best Performing Content</CardTitle>
                <Button variant="ghost" size="sm">
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                {bestContent.map((content) => (
                  <ContentItem key={content.id} content={content} />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Activity Feed */}
        <div className="space-y-6">
          {/* Activity Feed */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Activity Feed</CardTitle>
                <Badge variant="secondary">
                  <Zap className="h-3 w-3 mr-1" />
                  Live
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activityFeed.map((activity) => (
                  <ActivityItem key={activity.id} activity={activity} />
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Insights */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Quick Insights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-2">
                <div className="h-2 w-2 rounded-full bg-emerald-500 mt-2" />
                <div>
                  <p className="text-sm font-medium">Fastest Growing</p>
                  <p className="text-xs text-muted-foreground">
                    @foodie_sarah with 15.8% growth this month
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="h-2 w-2 rounded-full bg-blue-500 mt-2" />
                <div>
                  <p className="text-sm font-medium">Highest Engagement</p>
                  <p className="text-xs text-muted-foreground">
                    @foodie_sarah with 6.5% engagement rate
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="h-2 w-2 rounded-full bg-orange-500 mt-2" />
                <div>
                  <p className="text-sm font-medium">Most Active</p>
                  <p className="text-xs text-muted-foreground">
                    @fitness_mike with 15 posts per week
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
