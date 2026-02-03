"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";

const items = [
  { id: "script", label: "AI Script Generated", defaultChecked: true },
  { id: "tone", label: "Tone optimization applied", defaultChecked: true },
  { id: "media", label: "Add media assets (0/2)", defaultChecked: false },
  { id: "schedule", label: "Scheduled for peak hours", defaultChecked: false },
];

export function PostChecklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>(
    Object.fromEntries(items.map((i) => [i.id, i.defaultChecked]))
  );

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Post Checklist</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {items.map((item) => (
          <label key={item.id} className="flex items-center gap-3 cursor-pointer">
            <Checkbox
              checked={checked[item.id]}
              onCheckedChange={(v) =>
                setChecked((prev) => ({ ...prev, [item.id]: !!v }))
              }
            />
            <span className="text-sm">{item.label}</span>
          </label>
        ))}
      </CardContent>
    </Card>
  );
}
