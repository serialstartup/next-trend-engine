"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Rocket, VideoOff, Users, Clapperboard, Loader2 } from "lucide-react";
import { TONES } from "@/lib/constants";
import { completeOnboarding } from "@/lib/actions/profile";
import type { ContentStyle, Tone } from "@/lib/types";

const styleCards: {
  id: ContentStyle;
  label: string;
  description: string;
  icon: React.ElementType;
}[] = [
  {
    id: "faceless",
    label: "Faceless Content",
    description: "Stock footage, AI voices, and animations.",
    icon: VideoOff,
  },
  {
    id: "personality",
    label: "Personality Driven",
    description: "Talking head, vlogs, and personal branding.",
    icon: Users,
  },
  {
    id: "curator",
    label: "Media Curator",
    description: "Repurposing clips, reactions, and commentary.",
    icon: Clapperboard,
  },
];

export function StepTwoForm() {
  const router = useRouter();
  const [style, setStyle] = useState<ContentStyle | null>(null);
  const [tones, setTones] = useState<Tone[]>([]);
  const [loading, setLoading] = useState(false);

  const toggleTone = (t: Tone) =>
    setTones((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]
    );

  const canFinish = style !== null && tones.length > 0;

  return (
    <Card className="w-full max-w-2xl">
      <CardContent className="p-8">
        {/* Progress */}
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">Step 2 of 2: Define your content style</span>
          <span className="text-primary font-medium">100% Complete</span>
        </div>
        <Progress value={100} className="mt-2 h-2" />

        {/* Content Style */}
        <div className="mt-10 text-center">
          <h2 className="text-2xl font-bold">Define Your Content Style</h2>
          <p className="mt-2 text-muted-foreground">
            Tell us how you create so we can tailor the viral hooks to your
            specific format.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-4">
          {styleCards.map((s) => {
            const selected = style === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setStyle(s.id)}
                className={cn(
                  "relative flex flex-col items-center gap-3 rounded-xl border-2 bg-muted/30 p-6 text-center transition-all hover:bg-muted/50",
                  selected
                    ? "border-primary bg-primary/5"
                    : "border-transparent"
                )}
              >
                {selected && (
                  <div className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white">
                    <Check className="h-4 w-4" />
                  </div>
                )}
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="font-bold">{s.label}</h3>
                <p className="text-xs text-muted-foreground">{s.description}</p>
              </button>
            );
          })}
        </div>

        {/* Tone */}
        <div className="mt-12 text-center">
          <h2 className="text-2xl font-bold">Tone of Voice</h2>
          <p className="mt-2 text-muted-foreground">
            What&apos;s the vibe of your channel?
          </p>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {(Object.keys(TONES) as Tone[]).map((key) => {
            const selected = tones.includes(key);
            return (
              <Badge
                key={key}
                variant={selected ? "default" : "outline"}
                className={cn(
                  "cursor-pointer px-4 py-2 text-sm transition-colors",
                  selected && "bg-primary text-primary-foreground"
                )}
                onClick={() => toggleTone(key)}
              >
                {TONES[key].label}
              </Badge>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Button
            size="lg"
            className="w-full max-w-sm gap-2"
            disabled={!canFinish || loading}
            onClick={async () => {
              setLoading(true);
              await completeOnboarding({
                content_style: style!,
                tones,
              });
              router.push("/dashboard");
            }}
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Rocket className="h-4 w-4" />}
            {loading ? "Finishing..." : "Finish Setup"}
          </Button>
          <p className="mt-3 text-xs uppercase tracking-wider text-muted-foreground">
            Launch your Trend Engine
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
