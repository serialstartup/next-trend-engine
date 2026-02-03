import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Sparkles, Video } from "lucide-react";

const features = [
  {
    icon: TrendingUp,
    badge: { label: "TREND: #REFILL", color: "bg-green-500 text-white" },
    secondBadge: "EARLY",
    title: "Spot Trends Early",
    description:
      'Use green "Lifespan Pills" to identify high-potential trends before they peak. Our algorithm tracks velocity, not just volume.',
  },
  {
    icon: Sparkles,
    badge: null,
    secondBadge: null,
    title: "AI-Powered Ideation",
    description:
      "Go from trend to script instantly with our specialized creator AI. No more writer's block—just high-converting scripts.",
  },
  {
    icon: Video,
    badge: null,
    secondBadge: null,
    title: "One-Click Production",
    description:
      "Generate high-quality video drafts ready for export. We handle the formatting and stock selection so you can focus on polishing.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="bg-muted/30 py-24">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          The Creator&apos;s Edge
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          From discovery to production in one click. We&apos;ve built the
          ultimate workflow for the modern solo-creator.
        </p>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Card key={f.title} className="text-left">
              <CardContent className="pt-6">
                <div className="mb-6 flex h-40 items-center justify-center rounded-lg bg-muted/60">
                  {f.badge ? (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Badge className={f.badge.color}>{f.badge.label}</Badge>
                        <Badge variant="secondary" className="bg-green-100 text-green-700">
                          {f.secondBadge}
                        </Badge>
                      </div>
                      <div className="h-6 w-32 rounded bg-muted" />
                      <div className="h-6 w-24 rounded bg-muted" />
                    </div>
                  ) : f.title.includes("AI") ? (
                    <div className="space-y-1.5 text-left text-xs">
                      <p className="font-bold text-primary">AI Script Generator:</p>
                      <p className="text-muted-foreground">&quot;Hook: You won&apos;t believe how I organized my...&quot;</p>
                      <p className="text-muted-foreground">&quot;Transition: Fast-cut of the bottles...&quot;</p>
                    </div>
                  ) : (
                    <div className="text-center">
                      <div className="mx-auto h-12 w-12 rounded-full border-4 border-primary/30 border-t-primary animate-spin" />
                      <p className="mt-3 text-xs text-muted-foreground">Generating Video Draft...</p>
                      <p className="text-xs text-muted-foreground">74% Complete</p>
                    </div>
                  )}
                </div>
                <h3 className="text-lg font-bold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {f.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
