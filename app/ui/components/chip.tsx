import { cn } from "~/ui/helpers/cn";

type ChipTone = "green" | "amber" | "neutral" | "tag";

const TONES: Record<ChipTone, { wrap: string; dot: string; text: string }> = {
  green: { wrap: "bg-[#E7F1EA]", dot: "bg-gloss-green", text: "text-gloss-green-deep" },
  amber: { wrap: "bg-[#F6ECDA]", dot: "bg-[#C8922F]", text: "text-[#9A6E1E]" },
  neutral: { wrap: "bg-[#EFEAE0]", dot: "bg-gloss-dust-soft", text: "text-gloss-ink-soft" },
  tag: { wrap: "bg-[#F1E6DC]", dot: "", text: "text-gloss-brass" },
};

/** Tinted status / tag chip with an optional leading dot. Never a loud fill. */
export function Chip({
  children,
  tone = "neutral",
  dot,
  className,
}: {
  children: React.ReactNode;
  tone?: ChipTone;
  dot?: boolean;
  className?: string;
}) {
  const t = TONES[tone];
  const showDot = dot ?? tone !== "tag";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-gloss-pill px-3 py-1.5 font-sans text-[13px] font-medium",
        t.wrap,
        t.text,
        className,
      )}
    >
      {showDot ? <span className={cn("h-[7px] w-[7px] rounded-full", t.dot)} /> : null}
      {children}
    </span>
  );
}
