"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sparkles, Zap } from "lucide-react";
import { mockAiSuggestions } from "@/lib/mock-data";

export function AiSuggestionsPanel() {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between pb-4">
        <CardTitle className="flex items-center gap-2 text-base">
          <Sparkles className="h-5 w-5 text-primary" />
          AI Suggestions
        </CardTitle>
        <Badge variant="destructive" className="text-[10px]">
          NEW
        </Badge>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Hook Idea */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Hook Idea
          </p>
          <blockquote className="mt-2 border-l-2 border-primary pl-3 text-sm italic">
            {mockAiSuggestions.hookIdea.content}
          </blockquote>
          <div className="mt-3 flex gap-2">
            <Button variant="outline" size="sm">
              View Script
            </Button>
            <Button size="sm">Create</Button>
          </div>
        </div>

        {/* Format Swap */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Format Swap
          </p>
          <p className="mt-2 text-sm">
            Break down the{" "}
            <span className="font-semibold text-primary">#RateHike</span> meme
            but apply it to{" "}
            <span className="font-semibold text-primary underline">
              Skincare Products
            </span>{" "}
            inflation.
          </p>
          <div className="mt-3 flex gap-2">
            <Button variant="outline" size="sm">
              View Script
            </Button>
            <Button size="sm">Create</Button>
          </div>
        </div>

        {/* Quick Win */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Quick Win
          </p>
          <p className="mt-2 text-sm">
            The{" "}
            <span className="font-semibold text-primary">AI Voiceover</span>{" "}
            trend is peaking in your niche. Use it for a &apos;Behind the
            Scenes&apos; vlog today.
          </p>
          <div className="mt-3 flex gap-2">
            <Button variant="outline" size="sm">
              View Script
            </Button>
            <Button size="sm">Create</Button>
          </div>
        </div>

        {/* Pro Tip */}
        <div className="rounded-lg bg-muted/50 p-3">
          <p className="flex items-center gap-1.5 text-sm font-semibold">
            <Zap className="h-4 w-4" />
            Pro Tip
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {mockAiSuggestions.proTip}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
