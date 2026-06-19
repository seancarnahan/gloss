import type { ComponentStory } from "./story-types";

/** Frames a single story: labelled header + a parchment preview stage. */
export function StoryCanvas({ story }: { story: ComponentStory }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-gloss-md border border-gloss-hairline bg-gloss-leaf">
      <div className="flex items-center justify-between border-b border-gloss-hairline px-4 py-3">
        <span className="font-sans text-[13px] font-semibold text-gloss-ink">
          {story.name}
        </span>
        {story.note ? (
          <span className="font-sans text-[11px] text-gloss-dust">{story.note}</span>
        ) : null}
      </div>
      <div className="flex flex-wrap items-center gap-3 bg-gloss-parchment px-5 py-7">
        {story.render()}
      </div>
    </div>
  );
}
