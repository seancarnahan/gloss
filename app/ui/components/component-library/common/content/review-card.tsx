import { Avatar } from "~/ui/components/component-library/common/data-display/avatar";
import { cn } from "~/ui/helpers/cn";

/** A logged verdict — serif quote with a left green rule and the reviewer. */
export function ReviewCard({
  quote,
  author,
  meta,
  avatarFrom,
  avatarTo,
  className,
}: {
  quote: string;
  author: string;
  meta: string;
  avatarFrom?: string;
  avatarTo?: string;
  className?: string;
}) {
  return (
    <div className={cn("border-l-2 border-gloss-green pl-5", className)}>
      <p className="font-serif text-[19px] italic leading-snug text-gloss-ink">
        {quote}
      </p>
      <div className="mt-4 flex items-center gap-3">
        <Avatar size={32} from={avatarFrom} to={avatarTo} />
        <div className="flex flex-col gap-0.5">
          <span className="font-sans text-[13px] font-semibold text-gloss-ink">
            {author}
          </span>
          <span className="font-sans text-[12px] text-gloss-dust">{meta}</span>
        </div>
      </div>
    </div>
  );
}
