import { Progress } from "@/components/ui/progress";
import Link from "next/link";

export function FactoryHeader() {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="text-sm text-muted-foreground">
        <Link href="/dashboard" className="text-primary hover:underline">Trends</Link>
        {" / "}
        <span className="font-semibold text-foreground">
          Scripting: AI Revolution 2024
        </span>
      </div>
      <div className="w-full max-w-xs">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold uppercase tracking-wider text-muted-foreground">
            Content Readiness
          </span>
          <span className="font-bold text-primary">85%</span>
        </div>
        <Progress value={85} className="mt-1 h-2" />
        <p className="mt-1 text-xs text-primary">
          Optimized for high engagement
        </p>
      </div>
    </div>
  );
}
