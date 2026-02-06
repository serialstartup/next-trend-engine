import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  BarChart3, 
  Download, 
  FileText, 
  TrendingUp, 
  Users, 
  Eye, 
  Heart, 
  Share2, 
  Plus,
  Calendar,
  Clock,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";

// ── Mock Data ─────────────────────────────────────────────────────────────────────

const mockKeyMetrics = [
  { 
    label: "Total Views", 
    value: "2.4M", 
    change: "+12.5%", 
    trend: "up",
    icon: Eye,
    color: "text-blue-500"
  },
  { 
    label: "Engagement Rate", 
    value: "8.7%", 
    change: "+2.3%", 
    trend: "up",
    icon: Heart,
    color: "text-pink-500"
  },
  { 
    label: "Total Followers", 
    value: "45.2K", 
    change: "+5.8%", 
    trend: "up",
    icon: Users,
    color: "text-purple-500"
  },
  { 
    label: "Shares", 
    value: "12.1K", 
    change: "-1.2%", 
    trend: "down",
    icon: Share2,
    color: "text-orange-500"
  },
];

const mockReportCards = [
  {
    id: "performance",
    title: "Performance Summary",
    description: "Overview of your content performance across all platforms",
    icon: BarChart3,
    color: "bg-blue-500",
    lastGenerated: "2 hours ago",
    status: "ready"
  },
  {
    id: "growth",
    title: "Growth Report",
    description: "Follower growth and audience expansion analysis",
    icon: TrendingUp,
    color: "bg-green-500",
    lastGenerated: "1 day ago",
    status: "ready"
  },
  {
    id: "content",
    title: "Content Report",
    description: "Best performing content and content type analysis",
    icon: FileText,
    color: "bg-purple-500",
    lastGenerated: "3 days ago",
    status: "ready"
  },
  {
    id: "audience",
    title: "Audience Report",
    description: "Demographics, interests, and behavior analysis",
    icon: Users,
    color: "bg-orange-500",
    lastGenerated: "1 week ago",
    status: "outdated"
  },
];

const mockRecentReports = [
  {
    id: "rep-001",
    name: "January 2025 Performance Report",
    type: "Performance Summary",
    createdAt: "2025-02-01T10:00:00Z",
    size: "2.4 MB",
    format: "PDF"
  },
  {
    id: "rep-002",
    name: "Q4 2024 Growth Analysis",
    type: "Growth Report",
    createdAt: "2025-01-15T14:30:00Z",
    size: "1.8 MB",
    format: "PDF"
  },
  {
    id: "rep-003",
    name: "December 2024 Content Stats",
    type: "Content Report",
    createdAt: "2025-01-01T09:00:00Z",
    size: "3.1 MB",
    format: "Excel"
  },
  {
    id: "rep-004",
    name: "2024 Annual Audience Report",
    type: "Audience Report",
    createdAt: "2024-12-31T23:59:00Z",
    size: "5.2 MB",
    format: "PDF"
  },
  {
    id: "rep-005",
    name: "November 2024 Performance",
    type: "Performance Summary",
    createdAt: "2024-12-01T11:00:00Z",
    size: "2.1 MB",
    format: "PDF"
  },
];

const mockWeeklyData = [
  { day: "Mon", views: 45000, engagement: 8.2 },
  { day: "Tue", views: 52000, engagement: 9.1 },
  { day: "Wed", views: 48000, engagement: 7.8 },
  { day: "Thu", views: 61000, engagement: 10.2 },
  { day: "Fri", views: 55000, engagement: 8.9 },
  { day: "Sat", views: 67000, engagement: 11.5 },
  { day: "Sun", views: 72000, engagement: 12.1 },
];

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Reports & Analytics</h1>
          <p className="text-muted-foreground mt-1">
            Comprehensive insights and analytics for your content performance
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Generate New Report
        </Button>
      </div>

      {/* Key Metrics Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {mockKeyMetrics.map((metric, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {metric.label}
              </CardTitle>
              <metric.icon className={`h-4 w-4 ${metric.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <div className="flex items-center gap-1 text-xs">
                {metric.trend === "up" ? (
                  <ArrowUpRight className="h-3 w-3 text-green-500" />
                ) : (
                  <ArrowDownRight className="h-3 w-3 text-red-500" />
                )}
                <span className={metric.trend === "up" ? "text-green-500" : "text-red-500"}>
                  {metric.change}
                </span>
                <span className="text-muted-foreground">from last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Report Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {mockReportCards.map((report) => (
          <Card key={report.id} className="cursor-pointer hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className={`p-2 rounded-lg ${report.color}`}>
                  <report.icon className="h-5 w-5 text-white" />
                </div>
                <Badge variant={report.status === "ready" ? "default" : "secondary"}>
                  {report.status === "ready" ? "Ready" : "Outdated"}
                </Badge>
              </div>
              <CardTitle className="mt-4 text-lg">{report.title}</CardTitle>
              <CardDescription>{report.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {report.lastGenerated}
                </span>
                <Button variant="ghost" size="sm" className="gap-1">
                  <Download className="h-3 w-3" />
                  Download
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tabs for Recent Reports & History */}
      <Tabs defaultValue="recent" className="space-y-4">
        <TabsList>
          <TabsTrigger value="recent">Recent Reports</TabsTrigger>
          <TabsTrigger value="history">Report History</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="recent" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Reports</CardTitle>
              <CardDescription>
                Your recently generated reports ready for download
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockRecentReports.map((report, index) => (
                  <div 
                    key={report.id} 
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-muted rounded-lg">
                        <FileText className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-medium">{report.name}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Badge variant="outline">{report.type}</Badge>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(report.createdAt).toLocaleDateString()}
                          </span>
                          <span>{report.size}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">{report.format}</Badge>
                      <Button variant="outline" size="sm" className="gap-1">
                        <Download className="h-3 w-3" />
                        Download
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Report History</CardTitle>
              <CardDescription>
                All your past reports and analytics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockRecentReports.reverse().map((report, index) => (
                  <div 
                    key={report.id} 
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-muted rounded-lg">
                        <FileText className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-medium">{report.name}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Badge variant="outline">{report.type}</Badge>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(report.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="gap-1">
                      <Download className="h-3 w-3" />
                      Download
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="scheduled" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Scheduled Reports</CardTitle>
              <CardDescription>
                Automated reports scheduled for regular delivery
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <BarChart3 className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium">Weekly Performance Summary</p>
                        <p className="text-sm text-muted-foreground">
                          Every Monday at 9:00 AM
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="default">Active</Badge>
                      <Button variant="outline" size="sm">Edit</Button>
                    </div>
                  </div>
                </div>
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <TrendingUp className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium">Monthly Growth Report</p>
                        <p className="text-sm text-muted-foreground">
                          1st of every month at 8:00 AM
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="default">Active</Badge>
                      <Button variant="outline" size="sm">Edit</Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Performance Chart Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Weekly Performance Overview</CardTitle>
          <CardDescription>
            Views and engagement metrics for the past week
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockWeeklyData.map((day, index) => (
              <div key={day.day} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{day.day}</span>
                  <span className="text-muted-foreground">
                    {day.views.toLocaleString()} views • {day.engagement}% engagement
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <Progress value={(day.views / 80000) * 100} className="h-2" />
                  </div>
                  <div className="space-y-1">
                    <Progress value={(day.engagement / 15) * 100} className="h-2" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Generate Report CTA */}
      <Card className="bg-muted/50 border-dashed">
        <CardContent className="flex items-center justify-between p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <FileText className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="font-medium">Need a custom report?</p>
              <p className="text-sm text-muted-foreground">
                Generate a tailored report with your specific metrics and date range
              </p>
            </div>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Custom Report
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
