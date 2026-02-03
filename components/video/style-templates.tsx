"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Palette, Play } from "lucide-react";

const templates = [
  { id: "cinematic", label: "Cinematic", subtitle: "High Fidelity", gradient: "from-gray-900 to-gray-700" },
  { id: "faceless", label: "Faceless", subtitle: "Ready for TikTok", gradient: "from-amber-700 to-amber-500" },
  { id: "dynamic", label: "Dynamic Text", subtitle: "Viral Captions", gradient: "from-gray-600 to-gray-400" },
  { id: "cyberpunk", label: "Cyberpunk", subtitle: "Neon & Dark", gradient: "from-green-800 to-green-600" },
  { id: "animation", label: "2D Animation", subtitle: "Minimalist", gradient: "from-teal-700 to-teal-500" },
];

export function StyleTemplates() {
  const [selected, setSelected] = useState("cinematic");

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <Palette className="h-5 w-5" />
          Style Templates
        </CardTitle>
        <Button variant="link" size="sm" className="text-primary">
          View All
        </Button>
      </CardHeader>
      <CardContent>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {templates.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelected(t.id)}
              className={cn(
                "relative flex h-36 w-28 shrink-0 flex-col justify-end rounded-lg bg-gradient-to-br p-3 text-white transition-all",
                t.gradient,
                selected === t.id && "ring-2 ring-primary ring-offset-2"
              )}
            >
              {selected === t.id && (
                <div className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary">
                  <Check className="h-3 w-3" />
                </div>
              )}
              {t.id === "dynamic" && (
                <Play className="absolute left-1/2 top-1/3 h-6 w-6 -translate-x-1/2 text-white/60" />
              )}
              <p className="text-xs font-bold">{t.label}</p>
              <p className="text-[10px] text-white/70">{t.subtitle}</p>
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
