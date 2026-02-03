import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockCaptions } from "@/lib/mock-data";

export function CaptionsPanel() {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between pb-2">
        <CardTitle className="text-base">Suggested Captions</CardTitle>
        <Badge className="bg-green-100 text-green-700 text-[10px]">
          VIRAL POTENTIAL
        </Badge>
      </CardHeader>
      <CardContent className="space-y-3">
        {mockCaptions.map((caption, i) => (
          <div key={i} className="rounded-lg bg-muted/50 p-3 text-sm">
            {caption}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
