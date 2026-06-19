import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "~/ui/helpers/cn";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: ReactNode;
  trailing?: ReactNode;
  containerClassName?: string;
}

/** Text / search field on the shared control chassis. */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ icon, trailing, containerClassName, className, ...props }, ref) => {
    return (
      <div
        className={cn(
          "flex items-center gap-2.5 rounded-gloss-md border border-gloss-hairline bg-gloss-leaf px-4 focus-within:border-gloss-line",
          containerClassName,
        )}
      >
        {icon ? <span className="shrink-0 text-gloss-dust">{icon}</span> : null}
        <input
          ref={ref}
          className={cn(
            "h-11 w-full bg-transparent font-sans text-[15px] text-gloss-ink placeholder:text-gloss-dust-soft focus:outline-none",
            className,
          )}
          {...props}
        />
        {trailing ? <span className="shrink-0 text-gloss-dust">{trailing}</span> : null}
      </div>
    );
  },
);
Input.displayName = "Input";
