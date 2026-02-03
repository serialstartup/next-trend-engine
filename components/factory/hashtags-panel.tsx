"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockHashtags } from "@/lib/mock-data";

export function HashtagsPanel() {
  const copyAll = () => {
    navigator.clipboard.writeText(mockHashtags.join(" "));
  };

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between pb-2">
        <CardTitle className="text-base">Trending Hashtags</CardTitle>
        <Button variant="link" size="sm" className="text-primary" onClick={copyAll}>
          Copy All
        </Button>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {mockHashtags.map((tag) => (
            <Badge key={tag} variant="outline" className="cursor-pointer">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
