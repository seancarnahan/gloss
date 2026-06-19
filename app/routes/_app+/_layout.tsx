import { Outlet } from "@remix-run/react";
import { Sidebar } from "~/ui/components/app-shell/sidebar";

/** The app shell — dark leather rail on the left, content on the right. */
export default function AppLayout() {
  return (
    <div className="flex min-h-screen bg-gloss-parchment">
      <Sidebar />
      <div className="min-h-screen min-w-0 flex-1">
        <Outlet />
      </div>
    </div>
  );
}
