import { cn } from "~/ui/helpers/cn";

/** A single big-number stat with a quiet label. */
export function StatBlock({
  value,
  label,
  className,
}: {
  value: string;
  label: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <span className="font-serif text-[34px] font-medium leading-none text-gloss-ink">
        {value}
      </span>
      <span className="font-sans text-[12px] tracking-wide text-gloss-dust">{label}</span>
    </div>
  );
}
