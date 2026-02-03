"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const tones = ["Funny", "Serious", "Energetic"] as const;

export function ToneSelector() {
  const [selected, setSelected] = useState<string>("Energetic");

  return (
    <div>
      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-primary">
        Voice Tone Selection
      </p>
      <div className="grid grid-cols-3 gap-0 rounded-lg border">
        {tones.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setSelected(t)}
            className={cn(
              "py-2.5 text-sm font-medium transition-colors",
              selected === t
                ? "bg-primary/5 text-primary"
                : "text-muted-foreground hover:bg-muted"
            )}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}
