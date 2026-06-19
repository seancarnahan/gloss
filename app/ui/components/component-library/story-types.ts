import type { ReactNode } from "react";

/** A single demonstrated variation of a component. */
export type ComponentStory = {
  name: string;
  /** Short caption shown on the right of the story header. */
  note?: string;
  /** Live preview. */
  render: () => ReactNode;
};

/** One catalogued component, with its variations. */
export type ComponentEntry = {
  /** URL slug, e.g. "button". */
  id: string;
  /** Display name. */
  name: string;
  /** Code export name, e.g. "Button". */
  codeName: string;
  /** One- or two-line description of intent. */
  description: string;
  stories: ComponentStory[];
};

/** A sidebar grouping of entries. */
export type ComponentGroup = {
  label: string;
  entries: ComponentEntry[];
};
