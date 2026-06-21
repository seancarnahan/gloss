/** Pure helpers for importing external apps into the catalog (no I/O). */

/** "Raycast: AI, Notes" -> "raycast-ai-notes". Stable, URL-safe. */
const slugify = (value: string): string => {
  const slug = value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 60);
  return slug || "app";
};

// Cover gradients mirror the seeded palette so imported apps look native.
const GRADIENTS = [
  { from: "#5B8DEF", to: "#3A5FCD" },
  { from: "#7E6CE0", to: "#5B49C4" },
  { from: "#E0563F", to: "#B83A28" },
  { from: "#409D69", to: "#2F7A50" },
  { from: "#C77DBB", to: "#8E4F86" },
  { from: "#4F7CC4", to: "#33599E" },
  { from: "#D9913B", to: "#B06E1E" },
];

/** Deterministic gradient for an app, so re-imports keep the same cover. */
const gradientFor = (seed: string): { from: string; to: string } => {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return GRADIENTS[hash % GRADIENTS.length];
};

export { slugify, gradientFor };
