"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { PLATFORMS, NICHES, CONTENT_STYLES, TONES } from "@/lib/constants";
import { useAuth } from "@/lib/supabase/auth-context";
import { mockProfile } from "@/lib/mock-data";
import { updateProfile } from "@/lib/actions/profile";
import type { Platform, Niche, ContentStyle, Tone } from "@/lib/types";
import { Save, VideoOff, Users, Clapperboard, Loader2 } from "lucide-react";

const styleIcons: Record<ContentStyle, React.ElementType> = {
  faceless: VideoOff,
  personality: Users,
  curator: Clapperboard,
};

export default function SettingsPage() {
  const { profile } = useAuth();
  const p = profile ?? mockProfile;

  const [name, setName] = useState(p.full_name || "");
  const [email] = useState(p.email);
  const [platforms, setPlatforms] = useState<Platform[]>(p.platforms);
  const [niches, setNiches] = useState<Niche[]>(p.niches);
  const [style, setStyle] = useState<ContentStyle | null>(p.content_style);
  const [tones, setTones] = useState<Tone[]>(p.tones);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const togglePlatform = (pl: Platform) =>
    setPlatforms((prev) => prev.includes(pl) ? prev.filter((x) => x !== pl) : [...prev, pl]);
  const toggleNiche = (n: Niche) =>
    setNiches((prev) => prev.includes(n) ? prev.filter((x) => x !== n) : [...prev, n]);
  const toggleTone = (t: Tone) =>
    setTones((prev) => prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]);

  async function handleSave() {
    setSaving(true);
    setFeedback(null);
    const result = await updateProfile({
      full_name: name,
      platforms,
      niches,
      content_style: style ?? undefined,
      tones,
    });
    setSaving(false);
    if (result.error) {
      setFeedback({ type: "error", message: result.error });
    } else {
      setFeedback({ type: "success", message: "Saved!" });
      setTimeout(() => setFeedback(null), 3000);
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-extrabold">Settings</h1>

      {/* Profile */}
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium">Full Name</label>
            <Input value={name} onChange={(e) => setName(e.target.value)} className="mt-1" />
          </div>
          <div>
            <label className="text-sm font-medium">Email</label>
            <Input value={email} disabled className="mt-1" />
          </div>
        </CardContent>
      </Card>

      {/* Platforms */}
      <Card>
        <CardHeader>
          <CardTitle>Platforms</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(PLATFORMS) as Platform[]).map((key) => (
              <Badge
                key={key}
                variant={platforms.includes(key) ? "default" : "outline"}
                className="cursor-pointer px-3 py-1.5"
                onClick={() => togglePlatform(key)}
              >
                {PLATFORMS[key].label}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Niches */}
      <Card>
        <CardHeader>
          <CardTitle>Niches</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(NICHES) as Niche[]).map((key) => (
              <Badge
                key={key}
                variant={niches.includes(key) ? "default" : "outline"}
                className="cursor-pointer px-3 py-1.5"
                onClick={() => toggleNiche(key)}
              >
                {NICHES[key].label}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Content Style */}
      <Card>
        <CardHeader>
          <CardTitle>Content Style</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-3">
            {(Object.keys(CONTENT_STYLES) as ContentStyle[]).map((key) => {
              const Icon = styleIcons[key];
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setStyle(key)}
                  className={cn(
                    "flex flex-col items-center gap-2 rounded-lg border-2 p-4 text-center transition-all",
                    style === key ? "border-primary bg-primary/5" : "border-transparent bg-muted/30"
                  )}
                >
                  <Icon className="h-6 w-6 text-primary" />
                  <span className="text-sm font-medium">{CONTENT_STYLES[key].label}</span>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Tones */}
      <Card>
        <CardHeader>
          <CardTitle>Tone of Voice</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(TONES) as Tone[]).map((key) => (
              <Badge
                key={key}
                variant={tones.includes(key) ? "default" : "outline"}
                className="cursor-pointer px-3 py-1.5"
                onClick={() => toggleTone(key)}
              >
                {TONES[key].label}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center gap-3">
        <Button className="gap-2" onClick={handleSave} disabled={saving}>
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {saving ? "Saving..." : "Save Preferences"}
        </Button>
        {feedback && (
          <span className={cn("text-sm font-medium", feedback.type === "success" ? "text-green-600" : "text-red-600")}>
            {feedback.message}
          </span>
        )}
      </div>
    </div>
  );
}
