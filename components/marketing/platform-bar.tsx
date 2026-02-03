import { Music, Camera, Youtube, Ghost } from "lucide-react";

const platforms = [
  { icon: Music, label: "TikTok" },
  { icon: Camera, label: "Instagram Reels" },
  { icon: Youtube, label: "YouTube Shorts" },
  { icon: Ghost, label: "Snapchat" },
];

export function PlatformBar() {
  return (
    <section className="border-y bg-muted/30 py-10">
      <p className="mb-6 text-center text-xs font-semibold tracking-widest text-primary uppercase">
        Optimized for Viral Platforms
      </p>
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-8">
        {platforms.map((p) => (
          <div key={p.label} className="flex items-center gap-2 text-muted-foreground">
            <p.icon className="h-5 w-5" />
            <span className="text-sm font-medium">{p.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
