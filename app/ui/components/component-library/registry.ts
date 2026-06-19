import { contentEntries } from "./stories/content.stories";
import { controlsEntries } from "./stories/controls.stories";
import { dataDisplayEntries } from "./stories/data-display.stories";
import { foundationsEntries } from "./stories/foundations.stories";
import type { ComponentEntry, ComponentGroup } from "./story-types";

/** Single source of truth for the component library — grouped for the nav. */
export const COMPONENT_GROUPS: ComponentGroup[] = [
  { label: "Foundations", entries: foundationsEntries },
  { label: "Controls", entries: controlsEntries },
  { label: "Data display", entries: dataDisplayEntries },
  { label: "Content", entries: contentEntries },
];

export const ALL_ENTRIES: ComponentEntry[] = COMPONENT_GROUPS.flatMap((g) => g.entries);

export const TOTAL_COMPONENT_COUNT = ALL_ENTRIES.length;

export const FIRST_COMPONENT_ID = ALL_ENTRIES[0]?.id ?? "color";

export function findComponentEntry(id: string): ComponentEntry | undefined {
  return ALL_ENTRIES.find((e) => e.id === id);
}
