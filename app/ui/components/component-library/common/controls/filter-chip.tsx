import { Slot } from "@radix-ui/react-slot";
import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "~/ui/helpers/cn";

/**
 * A selectable pill for filters and multi-select toggles (Discover category
 * filter, onboarding taste picks). Distinct from `Chip`, which is a static,
 * non-interactive status/tag tint. Use `asChild` to render it as a `Link`.
 */
const ACTIVE_TONE = {
  ink: "bg-gloss-ink text-gloss-parchment",
  green: "bg-gloss-green text-gloss-parchment",
} as const;

interface FilterChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  /** Fill color when active. */
  tone?: keyof typeof ACTIVE_TONE;
  asChild?: boolean;
}

export const FilterChip = forwardRef<HTMLButtonElement, FilterChipProps>(
  ({ active = false, tone = "ink", asChild = false, className, type, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : (type ?? "button")}
        aria-pressed={asChild ? undefined : active}
        className={cn(
          "inline-flex items-center rounded-gloss-pill px-4 py-2 font-sans text-[14px] font-medium transition-colors",
          active
            ? ACTIVE_TONE[tone]
            : "border border-gloss-line text-gloss-ink-soft hover:border-gloss-leather/60",
          className,
        )}
        {...props}
      />
    );
  },
);
FilterChip.displayName = "FilterChip";
