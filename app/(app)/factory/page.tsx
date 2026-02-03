import { FactoryHeader } from "@/components/factory/factory-header";
import { ToneSelector } from "@/components/factory/tone-selector";
import { ScriptEditor } from "@/components/factory/script-editor";
import { CaptionsPanel } from "@/components/factory/captions-panel";
import { HashtagsPanel } from "@/components/factory/hashtags-panel";
import { PostChecklist } from "@/components/factory/post-checklist";
import { MediaDropzone } from "@/components/factory/media-dropzone";

export default function FactoryPage() {
  return (
    <div className="space-y-6">
      <FactoryHeader />

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Left column */}
        <div className="space-y-6">
          <ToneSelector />
          <ScriptEditor />
        </div>

        {/* Right column */}
        <div className="space-y-6">
          <CaptionsPanel />
          <HashtagsPanel />
          <PostChecklist />
          <MediaDropzone />
        </div>
      </div>
    </div>
  );
}
