import { Code2 } from "lucide-react";
import { StoryCanvas } from "./story-canvas";
import type { ComponentEntry } from "./story-types";

/** Right panel — a component's header plus every one of its stories. */
export function ComponentLibraryViewer({ entry }: { entry: ComponentEntry }) {
  return (
    <div className="flex flex-1 flex-col overflow-y-auto">
      <header className="flex items-start justify-between gap-4 border-b border-gloss-hairline px-8 pb-5 pt-7">
        <div className="flex flex-col gap-1.5">
          <h1 className="font-serif text-[30px] font-medium leading-none text-gloss-ink">
            {entry.name}
          </h1>
          <p className="max-w-[640px] font-sans text-[13px] leading-relaxed text-gloss-ink-soft">
            {entry.description}
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-gloss-sm border border-gloss-hairline bg-gloss-leaf px-3 py-1.5 font-sans text-[12px] text-gloss-ink-soft">
          <Code2 className="h-3.5 w-3.5 text-gloss-dust" />
          {entry.codeName}
        </span>
      </header>
      <div className="flex flex-col gap-5 px-8 py-6">
        {entry.stories.map((story) => (
          <StoryCanvas key={story.name} story={story} />
        ))}
      </div>
    </div>
  );
}
