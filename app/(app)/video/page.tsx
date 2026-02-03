import { VideoPrompt } from "@/components/video/video-prompt";
import { StyleTemplates } from "@/components/video/style-templates";
import { FormatPresets } from "@/components/video/format-presets";
import { ExportSettings } from "@/components/video/export-settings";
import { PlanSummary } from "@/components/video/plan-summary";
import { GenerateButton } from "@/components/video/generate-button";
import Link from "next/link";

export default function VideoPage() {
  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="text-sm text-muted-foreground">
        <Link href="/dashboard" className="text-primary hover:underline">
          Projects
        </Link>
        {" / "}
        <span className="font-semibold text-foreground">New AI Video</span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
        {/* Left column */}
        <div className="space-y-6">
          <VideoPrompt />
          <StyleTemplates />
          <GenerateButton />
        </div>

        {/* Right column */}
        <div className="space-y-6">
          <FormatPresets />
          <ExportSettings />
          <PlanSummary />
        </div>
      </div>
    </div>
  );
}
