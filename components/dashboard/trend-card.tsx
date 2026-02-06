import Link from "next/link";
import { memo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendingUp, Play, Image as ImageIcon, X } from "lucide-react";
import { MOMENTUM_CONFIG } from "@/lib/constants";
import type { Trend } from "@/lib/types";

interface TrendCardProps {
  trend: Trend;
  className?: string;
}

function TrendCardComponent({ trend, className }: TrendCardProps) {
  const momentum = MOMENTUM_CONFIG[trend.momentum];

  return (
    <Card className={`overflow-hidden ${className ?? ""}`}>
      {/* Thumbnail placeholder */}
      <div className="relative aspect-video bg-muted">
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-700 to-gray-900">
          <Play className="h-8 w-8 text-white/60" />
        </div>
        <div className="absolute right-2 top-2 flex gap-1">
          <ImageIcon className="h-4 w-4 text-white/70" />
        </div>
        <Badge className={`absolute bottom-2 left-2 text-[10px] font-bold ${momentum.bgColor} ${momentum.color}`}>
          {momentum.label}
        </Badge>
      </div>

      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold leading-tight">{trend.title}</h3>
          <span className="flex shrink-0 items-center gap-1 text-sm font-semibold text-primary">
            <TrendingUp className="h-3.5 w-3.5" />
            {trend.growth_percent}%
          </span>
        </div>

        <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2">
          {trend.description}
        </p>

        <div className="mt-4 flex gap-2">
          <Button variant="outline" size="sm" asChild>
            <Link href={`/trends/${trend.id}`}>Details</Link>
          </Button>
          <Button size="sm" asChild>
            <Link href={`/factory?trend=${trend.id}`}>Use Hook</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export const TrendCard = memo(TrendCardComponent);
