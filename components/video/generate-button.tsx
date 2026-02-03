"use client";

import { Button } from "@/components/ui/button";
import { Zap, Info } from "lucide-react";

export function GenerateButton() {
  return (
    <div className="text-center">
      <Button size="lg" className="gap-2 px-12">
        <Zap className="h-5 w-5" />
        Generate Video
      </Button>
      <p className="mt-2 flex items-center justify-center gap-1 text-xs text-muted-foreground">
        <Info className="h-3.5 w-3.5" />
        Estimated time: 45-60 seconds. Uses 2 tokens.
      </p>
    </div>
  );
}
