import { cn } from "~/ui/helpers/cn";

/** Gradient avatar circle. Defaults to the warm leather gradient. */
export function Avatar({
  size = 34,
  from = "#C9A57A",
  to = "#A8703A",
  className,
}: {
  size?: number;
  from?: string;
  to?: string;
  className?: string;
}) {
  return (
    <span
      className={cn("inline-block shrink-0 rounded-full", className)}
      style={{
        width: size,
        height: size,
        backgroundImage: `linear-gradient(150deg, ${from}, ${to})`,
      }}
    />
  );
}
