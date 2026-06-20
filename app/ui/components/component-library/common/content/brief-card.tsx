import { Eyebrow } from "~/ui/components/component-library/common/foundations/eyebrow";
import { cn } from "~/ui/helpers/cn";

/** The AI "what to look for" brief — the differentiator. Brass-tinted, left rule. */
export function BriefCard({
  hook,
  points,
  className,
}: {
  hook: string;
  points: string[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-gloss-md border border-gloss-brief-border border-l-[3px] border-l-gloss-brass bg-gloss-brief-bg px-7 py-6",
        className,
      )}
    >
      <Eyebrow>What to look for · 3-minute brief</Eyebrow>
      <p className="mt-3 max-w-[820px] font-serif text-[20px] italic leading-snug text-gloss-ink-soft">
        {hook}
      </p>
      <div className="mt-5 flex flex-wrap gap-x-10 gap-y-4">
        {points.map((point, i) => (
          <div key={i} className="flex max-w-[260px] flex-col gap-1.5">
            <span className="font-sans text-[13px] font-semibold text-gloss-brass">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="font-sans text-[14px] leading-relaxed text-gloss-ink-soft">
              {point}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
