import { COLOR_TOKENS, TYPE_DISPLAY, TYPE_UI } from "~/ui/constants/design-tokens";
import type { ComponentEntry } from "../story-types";

const colorEntry: ComponentEntry = {
  id: "color",
  name: "Color",
  codeName: "tailwind.config.ts",
  description:
    "A library, not a dashboard. Warm paper and ink do the work; one forest-adjacent green is the only action color, and gilt shows up only on stars.",
  stories: [
    {
      name: "Palette",
      note: "8 tokens · gloss-*",
      render: () => (
        <div className="grid w-full grid-cols-4 gap-4">
          {COLOR_TOKENS.map((t) => (
            <div key={t.varName} className="flex flex-col gap-2">
              <span
                className="h-[88px] w-full rounded-gloss-sm border border-gloss-hairline"
                style={{ backgroundColor: t.hex }}
              />
              <div className="flex flex-col">
                <span className="font-sans text-[13px] font-semibold text-gloss-ink">
                  {t.name}
                </span>
                <span className="font-sans text-[11px] tracking-wide text-gloss-dust-soft">
                  {t.hex}
                </span>
                <span className="mt-1 font-sans text-[12px] leading-snug text-gloss-dust">
                  {t.role}
                </span>
              </div>
            </div>
          ))}
        </div>
      ),
    },
  ],
};

const typographyEntry: ComponentEntry = {
  id: "typography",
  name: "Typography",
  codeName: "font-serif / font-sans",
  description:
    "Newsreader is the human voice — titles, prompts, reviews, often italic. Inter is the machine — labels, counts, metadata. The contrast between them is the whole personality.",
  stories: [
    {
      name: "Display · Newsreader",
      note: "the human voice",
      render: () => (
        <div className="flex w-full flex-col gap-5">
          {TYPE_DISPLAY.map((t) => (
            <div key={t.spec} className="flex flex-col gap-1">
              <span className={t.className}>{t.sample}</span>
              <span className="font-sans text-[11px] tracking-wide text-gloss-dust-soft">
                {t.spec}
              </span>
            </div>
          ))}
        </div>
      ),
    },
    {
      name: "Interface · Inter",
      note: "the machine",
      render: () => (
        <div className="flex w-full flex-col gap-4">
          {TYPE_UI.map((t) => (
            <div key={t.spec} className="flex items-baseline gap-4">
              <span className={t.className}>{t.sample}</span>
              <span className="font-sans text-[11px] tracking-wide text-gloss-dust-soft">
                {t.spec}
              </span>
            </div>
          ))}
        </div>
      ),
    },
  ],
};

export const foundationsEntries: ComponentEntry[] = [colorEntry, typographyEntry];
