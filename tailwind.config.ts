import type { Config } from "tailwindcss";

/**
 * Gloss design system — "Bookish / Library".
 * One green (shelf), gilt only on stars, Newsreader for the human voice,
 * Inter for the machine. Tokens are prefixed `gloss-` so the system reads
 * as one coherent palette across the app.
 */
export default {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        gloss: {
          parchment: "#F4F1EA", // page ground, never pure white
          leaf: "#FBFAF6", // raised cards / surfaces
          ink: "#3A2A1A", // primary text, dark sidebar
          leather: "#58371A", // borders, secondary structure, numerals
          green: "#409D69", // the ONE action color — "shelve it"
          "green-deep": "#2F7A50", // green text on tint
          gilt: "#E9A93B", // star ratings only
          dust: "#7A7065", // captions, metadata
          hairline: "#E2D8C6", // borders / dividers
          line: "#C9B79A", // stronger border (outline buttons)
          "brief-bg": "#F3ECDD", // brief card ground
          "brief-border": "#E4D6BC",
          brass: "#A8703A", // eyebrow / accent labels
          "ink-soft": "#5A4632", // softer ink for body on cards
          "dust-soft": "#9A8A77", // faint metadata / placeholders
          "ink-line": "#C7A98A", // light tan text on the dark ink panel
          "ink-mute": "#8C7358", // muted tracked caps on the dark ink panel
          quill: "#6E5740", // soft-brown italic captions on parchment
        },
      },
      fontFamily: {
        serif: ['"Newsreader"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
      borderRadius: {
        "gloss-sm": "6px",
        "gloss-md": "8px",
        "gloss-lg": "12px",
        "gloss-pill": "20px",
      },
      boxShadow: {
        "gloss-card": "0 1px 3px rgba(58,42,26,0.05), 0 1px 2px rgba(58,42,26,0.06)",
        "gloss-float": "0 18px 44px -28px rgba(58,42,26,0.35)",
        "gloss-cover": "0 12px 26px -12px rgba(58,95,205,0.45)",
      },
      letterSpacing: {
        "gloss-caps": "0.16em",
        "gloss-eyebrow": "0.18em",
      },
    },
  },
  plugins: [],
} satisfies Config;
