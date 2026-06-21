import { Form, NavLink } from "@remix-run/react";
import { Search } from "lucide-react";
import { APP_NAV } from "~/ui/constants/nav";
import { cn } from "~/ui/helpers/cn";

const RAIL_WIDTH = 264;

/** Search field — submits to /discover so the rail can launch a search. */
function SidebarSearch() {
  return (
    <Form method="get" action="/discover" className="px-1 pb-1">
      <div className="flex items-center gap-2.5 rounded-gloss-md border border-white/10 bg-white/5 px-3">
        <Search className="h-4 w-4 shrink-0 text-[#9C8870]" strokeWidth={1.8} />
        <input
          name="q"
          placeholder="Search every app…"
          autoComplete="off"
          className="h-10 w-full bg-transparent font-sans text-[14px] text-gloss-parchment placeholder:text-[#9C8870] focus:outline-none"
        />
      </div>
    </Form>
  );
}

function Brand() {
  return (
    <div className="flex items-center gap-3 px-2.5 pb-5 pt-1">
      <span className="flex h-7 w-7 items-center justify-center rounded-gloss-sm bg-gloss-green font-serif text-[17px] font-bold text-gloss-parchment">
        G
      </span>
      <span className="font-serif text-[21px] font-medium text-gloss-parchment">Gloss</span>
    </div>
  );
}

/** Dark leather left rail. The app's spine. */
export function Sidebar() {
  return (
    <nav
      style={{ width: RAIL_WIDTH }}
      className="sticky top-0 flex h-dvh shrink-0 flex-col gap-1 bg-gloss-ink px-3 py-6"
    >
      <Brand />
      <SidebarSearch />
      {APP_NAV.map((group) => (
        <div key={group.label} className="flex flex-col gap-0.5 pt-2">
          <span className="px-3 pb-1.5 font-sans text-[10px] font-semibold uppercase tracking-gloss-eyebrow text-[#9C8870]">
            {group.label}
          </span>
          {group.items.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 rounded-gloss-md px-3 py-2.5 font-sans text-[14px] transition-colors",
                    isActive
                      ? "bg-gloss-green font-semibold text-gloss-parchment"
                      : "font-medium text-[#D9C7B0] hover:bg-white/5",
                  )
                }
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                <span className="flex-1">{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      ))}
      <div className="flex-1" />
      <div className="flex items-center gap-3 rounded-gloss-md border border-white/10 bg-white/5 p-3">
        <span
          className="h-[34px] w-[34px] shrink-0 rounded-full"
          style={{ backgroundImage: "linear-gradient(150deg,#C9A57A,#A8703A)" }}
        />
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="truncate font-sans text-[13px] font-semibold text-gloss-parchment">
            Sean Carnahan
          </span>
          <span className="truncate font-sans text-[11px] text-[#9C8870]">
            47 reviews · 2 followers
          </span>
        </div>
      </div>
    </nav>
  );
}
