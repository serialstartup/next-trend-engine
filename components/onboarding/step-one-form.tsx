"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { Check, ArrowRight, Loader2 } from "lucide-react";
import { NICHES } from "@/lib/constants";
import { updateProfile } from "@/lib/actions/profile";
import type { Platform, Niche } from "@/lib/types";

const platformCards: { id: Platform; label: string; gradient: string }[] = [
  { id: "tiktok", label: "TikTok", gradient: "from-black to-gray-800" },
  { id: "instagram", label: "Instagram", gradient: "from-pink-500 to-orange-400" },
  { id: "youtube", label: "YouTube", gradient: "from-red-600 to-red-800" },
];

export function StepOneForm() {
  const router = useRouter();
  const [platforms, setPlatforms] = useState<Platform[]>([]);
  const [niches, setNiches] = useState<Niche[]>([]);
  const [loading, setLoading] = useState(false);

  const togglePlatform = (p: Platform) =>
    setPlatforms((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]
    );

  const toggleNiche = (n: Niche) =>
    setNiches((prev) =>
      prev.includes(n) ? prev.filter((x) => x !== n) : [...prev, n]
    );

  const canContinue = platforms.length > 0 && niches.length >= 3;

  return (
    <Card className="w-full max-w-2xl">
      <CardContent className="p-8">
        {/* Progress */}
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">Step 1 of 2: Personalize your feed</span>
          <span className="text-primary font-medium">50% Complete</span>
        </div>
        <Progress value={50} className="mt-2 h-2" />

        {/* Platforms */}
        <div className="mt-10 text-center">
          <h2 className="text-2xl font-bold">Select your Platforms</h2>
          <p className="mt-2 text-muted-foreground">
            We&apos;ll monitor trends across these networks for you. Select all
            that apply.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-4">
          {platformCards.map((p) => {
            const selected = platforms.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => togglePlatform(p.id)}
                className={cn(
                  "relative flex aspect-[3/4] flex-col items-start justify-end rounded-xl bg-gradient-to-br p-4 text-white transition-all",
                  p.gradient,
                  selected && "ring-2 ring-primary ring-offset-2"
                )}
              >
                {selected && (
                  <div className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white">
                    <Check className="h-4 w-4" />
                  </div>
                )}
                <span className="text-lg font-bold">{p.label}</span>
              </button>
            );
          })}
        </div>

        {/* Niches */}
        <div className="mt-12 text-center">
          <h2 className="text-2xl font-bold">Choose your Niches</h2>
          <p className="mt-2 text-muted-foreground">
            Pick at least 3 categories to refine your engine results.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {(Object.keys(NICHES) as Niche[]).map((key) => {
            const selected = niches.includes(key);
            return (
              <Badge
                key={key}
                variant={selected ? "default" : "outline"}
                className={cn(
                  "cursor-pointer px-4 py-2 text-sm transition-colors",
                  selected && "bg-primary text-primary-foreground"
                )}
                onClick={() => toggleNiche(key)}
              >
                {NICHES[key].label}
              </Badge>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Button
            size="lg"
            className="w-full max-w-sm gap-2"
            disabled={!canContinue || loading}
            onClick={async () => {
              setLoading(true);
              await updateProfile({ platforms, niches });
              router.push("/onboarding/step-2");
            }}
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
            {loading ? "Saving..." : "Let\u0027s find some trends"}
          </Button>
          <p className="mt-3 text-xs uppercase tracking-wider text-muted-foreground">
            Press Enter to continue
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
