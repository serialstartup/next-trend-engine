"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  LayoutGrid,
  Music,
  Camera,
  Youtube,
  Twitter,
  RefreshCw,
  MonitorPlay,
} from "lucide-react";

const platformFilters = [
  { id: "all", label: "All Platforms", icon: LayoutGrid },
  { id: "tiktok", label: "TikTok", icon: Music },
  { id: "instagram", label: "Reels", icon: Camera },
  { id: "youtube", label: "Shorts", icon: Youtube },
  { id: "x", label: "X (Twitter)", icon: Twitter },
] as const;

const nicheFilters = [
  "SPORTS",
  "FINANCE",
  "MEME",
  "TECH",
  "BEAUTY",
  "GAMING",
  "TRAVEL",
] as const;

export function FiltersBar() {
  const [platform, setPlatform] = useState("all");
  const [niche, setNiche] = useState("MEME");

  return (
    <div className="space-y-4">
      {/* Platform tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {platformFilters.map((p) => (
          <Button
            key={p.id}
            variant={platform === p.id ? "default" : "outline"}
            size="sm"
            className="gap-2"
            onClick={() => setPlatform(p.id)}
          >
            <p.icon className="h-4 w-4" />
            {p.label}
          </Button>
        ))}

        <Button variant="outline" size="sm" className="ml-auto gap-2">
          <RefreshCw className="h-4 w-4" />
          Refresh Data
        </Button>
      </div>

      {/* Niche pills */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          Niches:
        </span>
        {nicheFilters.map((n) => (
          <Badge
            key={n}
            variant={niche === n ? "default" : "outline"}
            className={cn(
              "cursor-pointer px-3 py-1 text-xs",
              niche === n && "bg-primary text-primary-foreground"
            )}
            onClick={() => setNiche(n)}
          >
            {n}
          </Badge>
        ))}
      </div>
    </div>
  );
}
