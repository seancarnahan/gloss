import type { ReactNode } from "react";
import { AppCover } from "~/ui/components/component-library/common/data-display/app-cover";
import { StarRating } from "~/ui/components/component-library/common/data-display/star-rating";
import { cn } from "~/ui/helpers/cn";

/** The shelf list unit — an app as a row. Used in Discover, Search, shelves. */
export function AppRow({
  name,
  meta,
  iconUrl,
  coverFrom,
  coverTo,
  rating,
  rank,
  trailing,
  className,
}: {
  name: string;
  meta: string;
  iconUrl?: string | null;
  coverFrom?: string;
  coverTo?: string;
  rating?: number;
  rank?: number;
  trailing?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-4 rounded-gloss-md border border-gloss-hairline bg-gloss-leaf px-4 py-4",
        className,
      )}
    >
      {rank != null ? (
        <span className="w-6 shrink-0 font-serif text-[18px] font-medium text-gloss-brass">
          {String(rank).padStart(2, "0")}
        </span>
      ) : null}
      <AppCover size={50} src={iconUrl} alt={name} from={coverFrom} to={coverTo} />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="truncate font-serif text-[19px] font-semibold text-gloss-ink">
          {name}
        </span>
        <span className="truncate font-sans text-[13px] text-gloss-dust">{meta}</span>
      </div>
      {rating != null ? (
        <span className="hidden shrink-0 items-center gap-1.5 sm:flex">
          <StarRating value={rating} size={15} />
          <span className="font-sans text-[14px] font-semibold text-gloss-ink-soft">
            {rating.toFixed(1)}
          </span>
        </span>
      ) : null}
      {trailing ? <span className="shrink-0">{trailing}</span> : null}
    </div>
  );
}
