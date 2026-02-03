import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Zap, BarChart3, PlayCircle } from "lucide-react";
import Link from "next/link";

const liveTrends = [
  {
    icon: TrendingUp,
    iconBg: "bg-purple-100 text-purple-600",
    title: "ASMR Restocking",
    subtitle: '"Organization & Calm"',
    badge: "EARLY LIFESPAN",
    badgeColor: "bg-green-100 text-green-700",
    growth: "+450%",
  },
  {
    icon: Zap,
    iconBg: "bg-blue-100 text-blue-600",
    title: "POV: Work From Home",
    subtitle: '"Relatable Comedy"',
    badge: "PEAKING NOW",
    badgeColor: "bg-purple-100 text-purple-700",
    growth: "+1.2k%",
  },
  {
    icon: BarChart3,
    iconBg: "bg-orange-100 text-orange-600",
    title: "Street Interviews",
    subtitle: '"Social Interaction"',
    badge: "SATURATED",
    badgeColor: "bg-gray-100 text-gray-700",
    growth: "+12%",
  },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left */}
          <div>
            <Badge variant="secondary" className="mb-6 gap-1.5">
              <span className="h-2 w-2 rounded-full bg-blue-500" />
              NEW: AI VIDEO DRAFTS
            </Badge>
            <h1 className="text-5xl font-extrabold tracking-tight lg:text-6xl">
              Stop Guessing,{" "}
              <span className="text-primary">Start Trending.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Harness the power of AI to identify viral social media trends
              before they peak. Generate scripts and videos in seconds.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <Button size="lg" asChild>
                <Link href="/auth/signup">Get Started for Free</Link>
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <PlayCircle className="h-5 w-5" />
                Watch Demo
              </Button>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              No credit card required. Join 5,000+ creators.
            </p>
          </div>

          {/* Right - Live Trends Dashboard Card */}
          <div className="flex justify-center lg:justify-end">
            <Card className="w-full max-w-md shadow-xl">
              <CardHeader className="flex-row items-center justify-between">
                <CardTitle className="text-base">Live Trends Dashboard</CardTitle>
                <div className="flex gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-red-400" />
                  <span className="h-3 w-3 rounded-full bg-yellow-400" />
                  <span className="h-3 w-3 rounded-full bg-green-400" />
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {liveTrends.map((t) => (
                  <div
                    key={t.title}
                    className="flex items-center gap-3 rounded-lg bg-muted/50 p-3"
                  >
                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${t.iconBg}`}>
                      <t.icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold truncate">{t.title}</p>
                      <p className="text-xs text-muted-foreground truncate">
                        {t.subtitle}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <Badge
                        variant="secondary"
                        className={`text-[10px] font-bold ${t.badgeColor}`}
                      >
                        {t.badge}
                      </Badge>
                      <p className="mt-1 text-xs font-semibold text-primary">
                        {t.growth}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
