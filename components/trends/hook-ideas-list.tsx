import { Card, CardContent } from "@/components/ui/card";
import { Lightbulb } from "lucide-react";
import { mockHookIdeas } from "@/lib/mock-data";

export function HookIdeasList() {
  return (
    <div>
      <h2 className="flex items-center gap-2 text-xl font-bold">
        <Lightbulb className="h-5 w-5 text-primary" />
        Hook Ideas
      </h2>
      <div className="mt-4 space-y-3">
        {mockHookIdeas.map((hook, i) => (
          <Card key={hook.id}>
            <CardContent className="flex items-start gap-4 p-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                {i + 1}
              </span>
              <p className="text-sm leading-relaxed">{hook.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
