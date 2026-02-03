"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Upload } from "lucide-react";

export function MediaDropzone() {
  return (
    <Card className="border-dashed">
      <CardContent className="flex flex-col items-center justify-center py-12">
        <Upload className="h-8 w-8 text-muted-foreground" />
        <p className="mt-3 text-xs font-bold uppercase tracking-wider text-primary">
          Drop Media Placeholder
        </p>
      </CardContent>
    </Card>
  );
}
