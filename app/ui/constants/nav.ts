import { Blocks, Compass, type LucideIcon } from "lucide-react";

export type AppNavItem = {
  label: string;
  to: string;
  icon: LucideIcon;
  /** Extra path prefixes that should also mark this item active. */
  match?: string;
};

/**
 * Left-rail navigation. New product sections (Library, Profile…) slot in here.
 */
export const APP_NAV: { label: string; items: AppNavItem[] }[] = [
  {
    label: "Browse",
    items: [
      {
        label: "Discover",
        to: "/discover",
        icon: Compass,
        match: "/discover",
      },
    ],
  },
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
