import { cn } from "~/ui/helpers/cn";

/** Tracked-out micro-caps label — the brass eyebrow used above section titles. */
export function Eyebrow({
  children,
  className,
  tone = "brass",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "brass" | "dust" | "green";
}) {
  const toneClass =
    tone === "dust"
      ? "text-gloss-dust"
      : tone === "green"
        ? "text-gloss-green-deep"
        : "text-gloss-brass";
  return (
    <span
      className={cn(
        "font-sans text-[11px] font-semibold uppercase tracking-gloss-caps",
        toneClass,
        className,
      )}
    >
      {children}
    </span>
  );
}
