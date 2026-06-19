/** Canonical Gloss palette + type scale. Source of truth for the Foundations stories. */

export type ColorToken = {
  name: string;
  varName: string; // tailwind token, e.g. gloss-parchment
  hex: string;
  role: string;
  dark?: boolean; // render label in light text on the swatch caption row
};

export const COLOR_TOKENS: ColorToken[] = [
  { name: "Parchment", varName: "gloss-parchment", hex: "#F4F1EA", role: "Page ground, never pure white" },
  { name: "Leaf", varName: "gloss-leaf", hex: "#FBFAF6", role: "Raised cards + surfaces" },
  { name: "Ink-brown", varName: "gloss-ink", hex: "#3A2A1A", role: "Primary text + dark sidebar", dark: true },
  { name: "Leather", varName: "gloss-leather", hex: "#58371A", role: "Borders, accents, numerals", dark: true },
  { name: "Shelf green", varName: "gloss-green", hex: "#409D69", role: "The one action color — log it", dark: true },
  { name: "Gilt", varName: "gloss-gilt", hex: "#E9A93B", role: "Star ratings, nothing else" },
  { name: "Dust", varName: "gloss-dust", hex: "#7A7065", role: "Captions + metadata", dark: true },
  { name: "Hairline", varName: "gloss-hairline", hex: "#E2D8C6", role: "Borders + dividers" },
];

export type TypeSpec = {
  sample: string;
  className: string;
  spec: string;
};

export const TYPE_DISPLAY: TypeSpec[] = [
  { sample: "What did you learn today?", className: "font-serif text-[40px] font-medium leading-tight text-gloss-ink", spec: "Newsreader Medium · 40 / display" },
  { sample: "Sunlit — daily planner", className: "font-serif text-[28px] font-semibold text-gloss-ink", spec: "Newsreader SemiBold · 28 / title" },
  { sample: "Steal: the pre-filled first state.", className: "font-serif text-[20px] italic text-gloss-dust", spec: "Newsreader Italic · 20 / human voice" },
];

export const TYPE_UI: TypeSpec[] = [
  { sample: "Title 24 — section heads", className: "font-sans text-[24px] font-semibold text-gloss-ink", spec: "Inter SemiBold · 24" },
  { sample: "Body 15 — brief items, metadata", className: "font-sans text-[15px] text-gloss-ink", spec: "Inter Regular · 15" },
  { sample: "Label 13 — tags, counts, status", className: "font-sans text-[13px] font-medium text-gloss-ink", spec: "Inter Medium · 13" },
  { sample: "CAPS 11 — eyebrows", className: "font-sans text-[11px] font-semibold uppercase tracking-gloss-caps text-gloss-ink", spec: "Inter SemiBold · 11 · tracked" },
];
