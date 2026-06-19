import { cn } from "~/ui/helpers/cn";

const STAR_PATH =
  "M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01z";

function Star({ fill, size }: { fill: number; size: number }) {
  return (
    <span
      className="relative inline-block shrink-0"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 24 24" width={size} height={size} className="absolute inset-0">
        <path d={STAR_PATH} fill="none" stroke="#D8C7AE" strokeWidth={1.6} />
      </svg>
      <span
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${Math.max(0, Math.min(1, fill)) * 100}%` }}
      >
        <svg viewBox="0 0 24 24" width={size} height={size}>
          <path d={STAR_PATH} fill="#E9A93B" />
        </svg>
      </span>
    </span>
  );
}

/**
 * Gilt star rating — the only place gilt appears. Supports halves.
 * Pass `value` 0–5 (e.g. 4.5). Optional plain-English `label` keeps it
 * "taste, not a score".
 */
export function StarRating({
  value,
  size = 16,
  label,
  className,
}: {
  value: number;
  size?: number;
  label?: string;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span className="flex items-center gap-0.5">
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={i} fill={value - i} size={size} />
        ))}
      </span>
      {label ? (
        <span className="font-serif text-[15px] italic text-gloss-dust">
          {label}
        </span>
      ) : null}
    </span>
  );
}
