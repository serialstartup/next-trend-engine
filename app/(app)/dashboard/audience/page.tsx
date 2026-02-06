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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Users,
  TrendingUp,
  Heart,
  MessageCircle,
  Share2,
  ArrowUpRight,
  ArrowDownRight,
  Globe,
  Calendar,
  Filter,
  Download,
} from "lucide-react";

// Mock data for audience analytics
const audienceStats = {
  totalFollowers: 284500,
  followersGrowth: 12.4,
  engagementRate: 4.8,
  engagementGrowth: 0.3,
  avgViews: 125000,
  viewsGrowth: 8.2,
  sharesPerPost: 1250,
  sharesGrowth: 15.7,
};

const platformBreakdown = [
  { platform: "TikTok", followers: 145000, percentage: 51, color: "#000000" },
  { platform: "Instagram", followers: 89000, percentage: 31, color: "#E4405F" },
  { platform: "YouTube", followers: 50500, percentage: 18, color: "#FF0000" },
];

const demographics = {
  age: [
    { range: "13-17", percentage: 8 },
    { range: "18-24", percentage: 42 },
    { range: "25-34", percentage: 35 },
    { range: "35-44", percentage: 10 },
    { range: "45+", percentage: 5 },
  ],
  gender: [
    { type: "Female", percentage: 62 },
    { type: "Male", percentage: 35 },
    { type: "Other", percentage: 3 },
  ],
  topCountries: [
    { country: "United States", percentage: 45, flag: "🇺🇸" },
    { country: "United Kingdom", percentage: 18, flag: "🇬🇧" },
    { country: "Canada", percentage: 12, flag: "🇨🇦" },
    { country: "Australia", percentage: 8, flag: "🇦🇺" },
    { country: "Germany", percentage: 6, flag: "🇩🇪" },
  ],
};

const audienceSegments = [
  {
    id: 1,
    name: "Tech Enthusiasts",
    size: 45000,
    growth: 25,
    engagement: 6.2,
    description: "Users interested in product reviews and tech tutorials",
  },
  {
    id: 2,
    name: "Lifestyle Creators",
    size: 38000,
    growth: 18,
    engagement: 5.8,
    description: "Content creators seeking productivity tips",
  },
  {
    id: 3,
    name: "Gen Z Trends",
    size: 72000,
    growth: 32,
    engagement: 7.1,
    description: "Young audience following viral challenges",
  },
  {
    id: 4,
    name: "Professionals",
    size: 28000,
    growth: 8,
    engagement: 3.9,
    description: "Career-focused users seeking career advice",
  },
  {
    id: 5,
    name: "Gaming Community",
    size: 52000,
    growth: 15,
    engagement: 5.4,
    description: "Gamers interested in live streaming tips",
  },
];

const growthMetrics = {
  weekly: [
    { day: "Mon", followers: 282000, engagement: 4.5 },
    { day: "Tue", followers: 282500, engagement: 4.6 },
    { day: "Wed", followers: 283200, engagement: 4.7 },
    { day: "Thu", followers: 283800, engagement: 4.8 },
    { day: "Fri", followers: 284100, engagement: 4.9 },
    { day: "Sat", followers: 284300, engagement: 5.1 },
    { day: "Sun", followers: 284500, engagement: 5.0 },
  ],
  monthly: [
    { week: "Week 1", followers: 265000, engagement: 4.2 },
    { week: "Week 2", followers: 272000, engagement: 4.4 },
    { week: "Week 3", followers: 278000, engagement: 4.6 },
    { week: "Week 4", followers: 284500, engagement: 4.8 },
  ],
};

export default function AudiencePage() {
  const [timeRange, setTimeRange] = useState("7d");
  const [selectedPlatform, setSelectedPlatform] = useState("all");

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + "M";
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    }
    return num.toString();
  };

  return (
    <div>
      {/* Page Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">
            Audience Analytics
          </h1>
          <p className="text-muted-foreground mt-1">
            Understand your audience growth and engagement patterns
          </p>
        </div>
        <div className="flex gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[140px]">
              <Calendar className="size-4 mr-2" />
              <SelectValue placeholder="Time range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="default">
            <Download className="size-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Followers</CardDescription>
            <CardTitle className="text-2xl">
              {formatNumber(audienceStats.totalFollowers)}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-sm">
              {audienceStats.followersGrowth >= 0 ? (
                <ArrowUpRight className="size-4 text-green-500" />
              ) : (
                <ArrowDownRight className="size-4 text-red-500" />
              )}
              <span
                className={
                  audienceStats.followersGrowth >= 0
                    ? "text-green-500"
                    : "text-red-500"
                }
              >
                {audienceStats.followersGrowth >= 0 ? "+" : ""}
                {audienceStats.followersGrowth}%
              </span>
              <span className="text-muted-foreground">vs last period</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Engagement Rate</CardDescription>
            <CardTitle className="text-2xl">
              {audienceStats.engagementRate}%
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-sm">
              {audienceStats.engagementGrowth >= 0 ? (
                <ArrowUpRight className="size-4 text-green-500" />
              ) : (
                <ArrowDownRight className="size-4 text-red-500" />
              )}
              <span
                className={
                  audienceStats.engagementGrowth >= 0
                    ? "text-green-500"
                    : "text-red-500"
                }
              >
                {audienceStats.engagementGrowth >= 0 ? "+" : ""}
                {audienceStats.engagementGrowth}%
              </span>
              <span className="text-muted-foreground">vs last period</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Avg. Views per Post</CardDescription>
            <CardTitle className="text-2xl">
              {formatNumber(audienceStats.avgViews)}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-sm">
              {audienceStats.viewsGrowth >= 0 ? (
                <ArrowUpRight className="size-4 text-green-500" />
              ) : (
                <ArrowDownRight className="size-4 text-red-500" />
              )}
              <span
                className={
                  audienceStats.viewsGrowth >= 0
                    ? "text-green-500"
                    : "text-red-500"
                }
              >
                {audienceStats.viewsGrowth >= 0 ? "+" : ""}
                {audienceStats.viewsGrowth}%
              </span>
              <span className="text-muted-foreground">vs last period</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Avg. Shares per Post</CardDescription>
            <CardTitle className="text-2xl">
              {formatNumber(audienceStats.sharesPerPost)}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-sm">
              {audienceStats.sharesGrowth >= 0 ? (
                <ArrowUpRight className="size-4 text-green-500" />
              ) : (
                <ArrowDownRight className="size-4 text-red-500" />
              )}
              <span
                className={
                  audienceStats.sharesGrowth >= 0
                    ? "text-green-500"
                    : "text-red-500"
                }
              >
                {audienceStats.sharesGrowth >= 0 ? "+" : ""}
                {audienceStats.sharesGrowth}%
              </span>
              <span className="text-muted-foreground">vs last period</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid gap-6 lg:grid-cols-3 mb-6">
        {/* Growth Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Audience Growth</CardTitle>
                <CardDescription>
                  Follower and engagement trends over time
                </CardDescription>
              </div>
              <div className="flex gap-2">
                <Select
                  value={selectedPlatform}
                  onValueChange={setSelectedPlatform}
                >
                  <SelectTrigger className="w-[140px]">
                    <Filter className="size-4 mr-2" />
                    <SelectValue placeholder="Platform" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Platforms</SelectItem>
                    <SelectItem value="tiktok">TikTok</SelectItem>
                    <SelectItem value="instagram">Instagram</SelectItem>
                    <SelectItem value="youtube">YouTube</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="followers">
              <TabsList>
                <TabsTrigger value="followers">Followers</TabsTrigger>
                <TabsTrigger value="engagement">Engagement</TabsTrigger>
              </TabsList>
              <TabsContent value="followers" className="mt-4">
                <div className="h-[300px] flex items-center justify-center bg-muted/20 rounded-lg">
                  <div className="text-center">
                    <TrendingUp className="size-12 mx-auto text-muted-foreground mb-2" />
                    <p className="text-muted-foreground">
                      Interactive growth chart
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {timeRange === "7d" ? "Weekly" : timeRange === "30d" ? "Monthly" : "Yearly"} view
                    </p>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="engagement" className="mt-4">
                <div className="h-[300px] flex items-center justify-center bg-muted/20 rounded-lg">
                  <div className="text-center">
                    <Heart className="size-12 mx-auto text-muted-foreground mb-2" />
                    <p className="text-muted-foreground">
                      Interactive engagement chart
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {timeRange === "7d" ? "Weekly" : timeRange === "30d" ? "Monthly" : "Yearly"} view
                    </p>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Platform Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Platform Breakdown</CardTitle>
            <CardDescription>Followers by platform</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {platformBreakdown.map((item) => (
                <div key={item.platform} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div
                        className="size-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="font-medium">{item.platform}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-medium">
                        {formatNumber(item.followers)}
                      </span>
                      <span className="text-muted-foreground ml-2">
                        ({item.percentage}%)
                      </span>
                    </div>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${item.percentage}%`,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Demographics & Segments */}
      <div className="grid gap-6 lg:grid-cols-2 mb-6">
        {/* Demographics */}
        <Card>
          <CardHeader>
            <CardTitle>Demographics</CardTitle>
            <CardDescription>Audience age, gender, and location</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="age">
              <TabsList className="w-full">
                <TabsTrigger value="age" className="flex-1">
                  Age
                </TabsTrigger>
                <TabsTrigger value="gender" className="flex-1">
                  Gender
                </TabsTrigger>
                <TabsTrigger value="location" className="flex-1">
                  Location
                </TabsTrigger>
              </TabsList>

              <TabsContent value="age" className="mt-4 space-y-3">
                {demographics.age.map((item) => (
                  <div key={item.range} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>{item.range}</span>
                      <span className="text-muted-foreground">
                        {item.percentage}%
                      </span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full"
                        style={{ width: `${item.percentage * 2}%` }}
                      />
                    </div>
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="gender" className="mt-4 space-y-3">
                {demographics.gender.map((item) => (
                  <div key={item.type} className="flex items-center gap-3">
                    <div className="flex-1">
                      <div className="flex justify-between text-sm mb-1">
                        <span>{item.type}</span>
                        <span className="text-muted-foreground">
                          {item.percentage}%
                        </span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="location" className="mt-4 space-y-3">
                {demographics.topCountries.map((item) => (
                  <div
                    key={item.country}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{item.flag}</span>
                      <span className="text-sm">{item.country}</span>
                    </div>
                    <Badge variant="secondary">{item.percentage}%</Badge>
                  </div>
                ))}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Audience Segments */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Audience Segments</CardTitle>
                <CardDescription>Key audience groups and their behavior</CardDescription>
              </div>
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {audienceSegments.map((segment) => (
                <div
                  key={segment.id}
                  className="p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-medium">{segment.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {segment.description}
                      </p>
                    </div>
                    <Badge
                      variant={segment.growth > 20 ? "default" : "secondary"}
                    >
                      +{segment.growth}%
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Users className="size-4 text-muted-foreground" />
                      <span>{formatNumber(segment.size)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Heart className="size-4 text-muted-foreground" />
                      <span>{segment.engagement}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Growth Metrics Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Growth Metrics</CardTitle>
              <CardDescription>
                Detailed breakdown of your audience growth
              </CardDescription>
            </div>
            <Select defaultValue="weekly">
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="View by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    Period
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    Followers
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    Growth
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    Engagement
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {growthMetrics.weekly.map((metric) => (
                  <tr key={metric.day} className="border-b hover:bg-muted/30">
                    <td className="py-3 px-4 font-medium">{metric.day}</td>
                    <td className="py-3 px-4">
                      {formatNumber(metric.followers)}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1 text-green-500">
                        <ArrowUpRight className="size-4" />
                        <span>
                          +{metric.followers > 0 ? metric.followers.toLocaleString() : 0}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4">{metric.engagement}%</td>
                    <td className="py-3 px-4">
                      <Button variant="ghost" size="sm">
                        <Globe className="size-4 mr-1" />
                        Details
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
