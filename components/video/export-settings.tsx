"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";

export function ExportSettings() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-bold uppercase tracking-wider">
          Export Settings
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-xs font-medium text-primary">Quality</p>
          <select className="mt-1 w-full rounded-lg border bg-transparent p-2 text-sm">
            <option>Full HD (1080p)</option>
            <option>HD (720p)</option>
            <option>4K (2160p)</option>
          </select>
        </div>

        <div>
          <p className="text-xs font-medium text-primary">Voiceover Language</p>
          <select className="mt-1 w-full rounded-lg border bg-transparent p-2 text-sm">
            <option>English (US)</option>
            <option>English (UK)</option>
            <option>Spanish</option>
            <option>French</option>
          </select>
        </div>

        <div className="space-y-3">
          <label className="flex items-center justify-between">
            <span className="text-sm">Auto Captions</span>
            <Switch defaultChecked />
          </label>
          <label className="flex items-center justify-between">
            <span className="text-sm">Remove Watermark</span>
            <Switch />
          </label>
          <label className="flex items-center justify-between">
            <span className="text-sm">Background Music</span>
            <Switch defaultChecked />
          </label>
        </div>
      </CardContent>
    </Card>
  );
}
