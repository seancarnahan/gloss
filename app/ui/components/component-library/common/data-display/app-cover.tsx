import { cn } from "~/ui/helpers/cn";

/**
 * App icon. Renders the real icon when `src` is given; falls back to the
 * gradient stand-in (used while loading, or for apps without an icon).
 */
export function AppCover({
  size = 52,
  radius = 13,
  src,
  alt = "",
  from = "#5B8DEF",
  to = "#3A5FCD",
  className,
}: {
  size?: number;
  radius?: number;
  src?: string | null;
  alt?: string;
  from?: string;
  to?: string;
  className?: string;
}) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        width={size}
        height={size}
        loading="lazy"
        className={cn("inline-block shrink-0 object-cover", className)}
        style={{
          width: size,
          height: size,
          borderRadius: radius,
          // Faint hairline so light icons don't bleed into the parchment.
          boxShadow: "inset 0 0 0 1px rgba(58,42,26,0.08)",
        }}
      />
    );
  }

  return (
    <span
      className={cn("inline-block shrink-0", className)}
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        backgroundImage: `linear-gradient(150deg, ${from}, ${to})`,
      }}
    />
  );
}
