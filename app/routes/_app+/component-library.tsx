import type { MetaFunction } from "@remix-run/node";
import { Outlet } from "@remix-run/react";
import { ComponentLibraryNav } from "~/ui/components/component-library/component-library-nav";

export const meta: MetaFunction = () => [{ title: "Gloss · Component Library" }];

/** Component library shell — the catalog index rail + the active component viewer. */
export default function ComponentLibraryLayout() {
  return (
    <div className="flex h-dvh">
      <ComponentLibraryNav />
      <Outlet />
    </div>
  );
}
