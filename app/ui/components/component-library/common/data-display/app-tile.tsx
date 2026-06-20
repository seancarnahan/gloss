import type { ReactNode } from "react";
import { cn } from "~/ui/helpers/cn";

/** Library grid unit — a cover-forward tile with name, category, footer. */
export function AppTile({
  name,
  category,
  coverFrom = "#5B8DEF",
  coverTo = "#3A5FCD",
  footer,
  className,
}: {
  name: string;
  category: string;
  coverFrom?: string;
  coverTo?: string;
  footer?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex w-[200px] flex-col", className)}>
      <span
        className="h-[150px] w-full rounded-gloss-md"
        style={{ backgroundImage: `linear-gradient(150deg, ${coverFrom}, ${coverTo})` }}
      />
      <span className="mt-3.5 font-serif text-[20px] font-semibold text-gloss-ink">
        {name}
      </span>
      <span className="mt-0.5 font-sans text-[13px] text-gloss-dust">{category}</span>
      {footer ? <span className="mt-2">{footer}</span> : null}
    </div>
  );
}
