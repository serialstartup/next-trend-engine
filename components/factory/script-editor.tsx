"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, Bold, Italic, List, Link2, RefreshCw } from "lucide-react";
import { mockScript } from "@/lib/mock-data";

export function ScriptEditor() {
  const [script, setScript] = useState(mockScript);
  const charCount = script.length;
  const readingTime = Math.ceil(charCount / 12);

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <Sparkles className="h-5 w-5 text-primary" />
          AI Script Editor
        </CardTitle>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Bold className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Italic className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <List className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Link2 className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <textarea
          value={script}
          onChange={(e) => setScript(e.target.value)}
          className="min-h-[400px] w-full resize-none border-0 bg-transparent text-sm leading-relaxed focus:outline-none"
        />
        <div className="mt-4 flex items-center justify-between border-t pt-3">
          <p className="text-xs text-primary">
            Character count: {charCount} | Reading time: {readingTime}s
          </p>
          <Button variant="outline" size="sm" className="gap-2">
            <RefreshCw className="h-4 w-4" />
            Regenerate Script
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
