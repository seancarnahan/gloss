import { NavLink } from "@remix-run/react";
import { COMPONENT_GROUPS, TOTAL_COMPONENT_COUNT } from "./registry";
import { cn } from "~/ui/helpers/cn";

/** Middle rail — the catalog index, grouped, with the active entry highlighted. */
export function ComponentLibraryNav() {
  return (
    <nav className="flex w-[248px] shrink-0 flex-col gap-3 overflow-y-auto border-r border-gloss-hairline bg-gloss-leaf px-3 py-5">
      <div className="flex flex-col gap-0.5 px-2 pb-1">
        <span className="font-serif text-[18px] font-medium text-gloss-ink">Components</span>
        <span className="font-sans text-[11px] text-gloss-dust">
          {TOTAL_COMPONENT_COUNT} in the library
        </span>
      </div>
      {COMPONENT_GROUPS.map((group) => (
        <div key={group.label} className="flex flex-col gap-0.5">
          <span className="px-2 pb-1 font-sans text-[10px] font-semibold uppercase tracking-gloss-caps text-gloss-dust">
            {group.label}
          </span>
          {group.entries.map((entry) => (
            <NavLink
              key={entry.id}
              to={`/component-library/${entry.id}`}
              className={({ isActive }) =>
                cn(
                  "rounded-gloss-sm px-2 py-1.5 font-sans text-[13px] transition-colors",
                  isActive
                    ? "bg-gloss-hairline font-medium text-gloss-ink"
                    : "text-gloss-ink-soft hover:bg-gloss-hairline/60",
                )
              }
            >
              {entry.name}
            </NavLink>
          ))}
        </div>
      ))}
    </nav>
  );
}
