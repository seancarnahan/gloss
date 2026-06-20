import { cn } from "~/ui/helpers/cn";

/** Rounded gradient "app icon" cover. The visual stand-in for an app. */
export function AppCover({
  size = 52,
  radius = 13,
  from = "#5B8DEF",
  to = "#3A5FCD",
  className,
}: {
  size?: number;
  radius?: number;
  from?: string;
  to?: string;
  className?: string;
}) {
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
