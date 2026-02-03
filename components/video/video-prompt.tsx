"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

export function VideoPrompt() {
  const [prompt, setPrompt] = useState("");

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg">AI Video Production</CardTitle>
        <Badge variant="outline" className="text-xs font-mono">
          V2.4 ENGINE
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium">Video Prompt</p>
          <Button variant="ghost" size="sm" className="gap-1 text-primary">
            <Sparkles className="h-4 w-4" />
            Improve with AI
          </Button>
        </div>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe the video you want to create... e.g. A high-energy montage of surfing in Bali with lo-fi hip hop beats."
          className="mt-2 min-h-[120px] w-full resize-none rounded-lg border bg-transparent p-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </CardContent>
    </Card>
  );
}
