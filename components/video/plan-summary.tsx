import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CreditCard } from "lucide-react";
import { mockQuota } from "@/lib/mock-data";
import Link from "next/link";

export function PlanSummary() {
  const percent = Math.round(
    (mockQuota.video_tokens_used / mockQuota.video_tokens_limit) * 100
  );

  return (
    <Card className="bg-primary/5 border-primary/20">
      <CardHeader className="flex-row items-center gap-2 pb-2">
        <CreditCard className="h-5 w-5 text-primary" />
        <CardTitle className="text-sm font-bold uppercase tracking-wider text-primary">
          Plan Summary
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline justify-between">
          <p className="text-sm">Tokens Used This Month</p>
          <p className="text-lg font-bold">
            {mockQuota.video_tokens_used}/{mockQuota.video_tokens_limit}
          </p>
        </div>
        <Progress value={percent} className="mt-2 h-2" />
        <p className="mt-2 text-xs text-muted-foreground">
          Pro Plan. Tokens reset on the 1st of next month.
        </p>
        <Button size="sm" className="mt-4 w-full" asChild>
          <Link href="/billing">Upgrade Plan</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
