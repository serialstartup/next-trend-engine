import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Check } from "lucide-react";
import { mockPlans, mockQuota, mockProfile } from "@/lib/mock-data";

export default function BillingPage() {
  const currentPlan = mockPlans.find((p) => p.id === mockProfile.plan_id)!;

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <h1 className="text-2xl font-extrabold">Billing & Plan</h1>

      {/* Current plan */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Current Plan
            <Badge className="bg-primary/10 text-primary">{currentPlan.name}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex justify-between text-sm">
              <span>Trends Tracked</span>
              <span className="font-medium">{mockQuota.trends_used}/{mockQuota.trends_limit}</span>
            </div>
            <Progress value={(mockQuota.trends_used / mockQuota.trends_limit) * 100} className="mt-1 h-2" />
          </div>
          <div>
            <div className="flex justify-between text-sm">
              <span>AI Credits</span>
              <span className="font-medium">{mockQuota.ai_credits_used}/{mockQuota.ai_credits_limit}</span>
            </div>
            <Progress value={(mockQuota.ai_credits_used / mockQuota.ai_credits_limit) * 100} className="mt-1 h-2" />
          </div>
          <div>
            <div className="flex justify-between text-sm">
              <span>Video Tokens</span>
              <span className="font-medium">{mockQuota.video_tokens_used}/{mockQuota.video_tokens_limit}</span>
            </div>
            <Progress value={(mockQuota.video_tokens_used / mockQuota.video_tokens_limit) * 100} className="mt-1 h-2" />
          </div>
        </CardContent>
      </Card>

      {/* Plans grid */}
      <div className="grid gap-6 md:grid-cols-3">
        {mockPlans.map((plan) => {
          const isCurrent = plan.id === mockProfile.plan_id;
          return (
            <Card key={plan.id} className={isCurrent ? "border-primary" : ""}>
              <CardHeader>
                <CardTitle>{plan.name}</CardTitle>
                <p className="text-3xl font-extrabold">
                  ${plan.price_monthly}
                  <span className="text-sm font-normal text-muted-foreground">/mo</span>
                </p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  className="mt-6 w-full"
                  variant={isCurrent ? "outline" : "default"}
                  disabled={isCurrent}
                >
                  {isCurrent ? "Current Plan" : "Upgrade"}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
