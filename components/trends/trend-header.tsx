import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bookmark, TrendingUp } from "lucide-react";
import { MOMENTUM_CONFIG } from "@/lib/constants";
import type { Trend } from "@/lib/types";

export function TrendHeader({ trend }: { trend: Trend }) {
  const momentum = MOMENTUM_CONFIG[trend.momentum];

  return (
    <div>
      {/* Breadcrumb */}
      <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
        <span className="text-primary hover:underline cursor-pointer">Trends</span>
        <span>&gt;</span>
        <span className="truncate">{trend.title.slice(0, 20)}...</span>
      </div>

      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight lg:text-4xl">
            {trend.title}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Badge className={`${momentum.bgColor} ${momentum.color} gap-1`}>
              <TrendingUp className="h-3 w-3" />
              Viral Growth
            </Badge>
            {trend.niches.map((n) => (
              <Badge key={n} variant="secondary">
                #{n.charAt(0).toUpperCase() + n.slice(1)}
              </Badge>
            ))}
          </div>
          <p className="mt-3 text-muted-foreground">{trend.description}</p>
        </div>

        <Button variant="outline" className="shrink-0 gap-2">
          <Bookmark className="h-4 w-4" />
          Save Trend
        </Button>
      </div>
    </div>
  );
}
