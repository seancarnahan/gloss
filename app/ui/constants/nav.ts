import { Blocks, type LucideIcon } from "lucide-react";

export type AppNavItem = {
  label: string;
  to: string;
  icon: LucideIcon;
  /** Extra path prefixes that should also mark this item active. */
  match?: string;
};

/**
 * Left-rail navigation. One destination to start — the Component Library.
 * New product sections (Discover, Library, Profile…) slot in here later.
 */
export const APP_NAV: { label: string; items: AppNavItem[] }[] = [
  {
    label: "System",
    items: [
      {
        label: "Component Library",
        to: "/component-library",
        icon: Blocks,
        match: "/component-library",
      },
    ],
  },
];
