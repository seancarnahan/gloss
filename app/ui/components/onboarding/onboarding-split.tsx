import { cn } from "~/ui/helpers/cn";

const PILLARS = "DISCOVER · BRIEF · LOG · REVISIT";

/** Small green brand tile (the "G"). Also used on the 00d completion screen. */
export function GlossMark({ size = 30 }: { size?: number }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-[7px] bg-gloss-green font-serif font-semibold leading-none text-gloss-parchment"
      style={{ width: size, height: size, fontSize: Math.round(size * 0.5) }}
    >
      {/* Newsreader caps sit above the baseline; nudge down to optically center. */}
      <span style={{ transform: "translateY(0.06em)" }}>G</span>
    </span>
  );
}

/**
 * The onboarding split layout: a fixed editorial brand panel (left) and the
 * step content (right). Shared by 00a–00c so every step feels like one piece.
 */
export function OnboardingSplit({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className="flex min-h-screen bg-gloss-parchment">
      <aside className="hidden w-[44%] max-w-[560px] shrink-0 flex-col justify-between bg-gloss-ink px-14 pb-12 pt-14 lg:flex">
        <div className="flex items-center gap-2.5">
          <GlossMark />
          <span className="font-serif text-[22px] font-medium leading-none text-gloss-parchment">
            Gloss
          </span>
        </div>
        <div>
          <h1 className="font-serif text-[56px] font-medium leading-[1.02] text-gloss-parchment">
            A reading log for the apps you use.
          </h1>
          <p className="mt-6 max-w-[420px] font-serif text-[21px] italic leading-[1.5] text-gloss-ink-line">
            Discover what&apos;s worth trying, get a brief on what to look for,
            and keep a record of your taste as it sharpens.
          </p>
        </div>
        <p className="font-sans text-[13px] tracking-[0.12em] text-gloss-ink-mute">
          {PILLARS}
        </p>
      </aside>

      <main className="flex min-h-screen flex-1 flex-col justify-center px-8 py-16 sm:px-14">
        <div className={cn("w-full max-w-[600px]", className)}>{children}</div>
      </main>
    </div>
  );
}
