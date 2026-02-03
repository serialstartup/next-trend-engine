"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Smartphone, Square, Monitor } from "lucide-react";

const formats = [
  { id: "9:16", label: "TikTok / Reels (9:16)", icon: Smartphone },
  { id: "1:1", label: "Shorts (1:1)", icon: Square },
  { id: "16:9", label: "YouTube (16:9)", icon: Monitor },
] as const;

export function FormatPresets() {
  const [selected, setSelected] = useState("9:16");

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-bold uppercase tracking-wider">
          Format Preset
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {formats.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setSelected(f.id)}
            className={cn(
              "flex w-full items-center gap-3 rounded-lg border p-3 text-sm transition-all",
              selected === f.id
                ? "border-primary bg-primary/5 text-primary font-medium"
                : "text-muted-foreground hover:bg-muted"
            )}
          >
            <f.icon className="h-5 w-5" />
            <span>{f.label}</span>
          </button>
        ))}
      </CardContent>
    </Card>
  );
}
