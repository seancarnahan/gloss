import { cn } from "~/ui/helpers/cn";

/** Raised leaf surface with a leather hairline — the everyday container. */
export function Card({
  children,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "article" | "li";
}) {
  return (
    <Tag
      className={cn(
        "rounded-gloss-lg border border-gloss-hairline bg-gloss-leaf",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
