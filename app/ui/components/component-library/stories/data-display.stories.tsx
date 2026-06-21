import { AppCover } from "~/ui/components/component-library/common/data-display/app-cover";
import { AppRow } from "~/ui/components/component-library/common/data-display/app-row";
import { AppTile } from "~/ui/components/component-library/common/data-display/app-tile";
import { Avatar } from "~/ui/components/component-library/common/data-display/avatar";
import { Button } from "~/ui/components/component-library/common/controls/button";
import { Chip } from "~/ui/components/component-library/common/controls/chip";
import { StarRating } from "~/ui/components/component-library/common/data-display/star-rating";
import { StatBlock } from "~/ui/components/component-library/common/data-display/stat-block";
import type { ComponentEntry } from "../story-types";

// Self-contained sample icon (no network) to demo the real-icon `src` path.
const SAMPLE_ICON =
  "data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='100'%20height='100'%3E%3Crect%20width='100'%20height='100'%20rx='22'%20fill='%235B8DEF'/%3E%3Ctext%20x='50'%20y='70'%20font-size='56'%20text-anchor='middle'%20fill='white'%20font-family='Georgia'%3ES%3C/text%3E%3C/svg%3E";

const ratingEntry: ComponentEntry = {
  id: "star-rating",
  name: "Star rating",
  codeName: "StarRating",
  description:
    "The only place gilt appears. Supports halves, and an optional plain-English label so you're rating taste, not filing a score.",
  stories: [
    {
      name: "Values",
      note: "supports halves",
      render: () => (
        <div className="flex flex-col gap-3">
          <StarRating value={5} />
          <StarRating value={4.5} />
          <StarRating value={3} />
        </div>
      ),
    },
    {
      name: "With label",
      note: "taste, not a score",
      render: () => <StarRating value={4.5} size={26} label='"would steal from it"' />,
    },
  ],
};

const avatarEntry: ComponentEntry = {
  id: "avatar",
  name: "Avatar & Cover",
  codeName: "Avatar · AppCover",
  description:
    "Round avatars for people, rounded squares for apps. AppCover shows the real icon when given `src`; the gradient is the fallback.",
  stories: [
    {
      name: "Avatars",
      note: "people",
      render: () => (
        <>
          <Avatar size={48} />
          <Avatar size={48} from="#7E6CE0" to="#5B49C4" />
          <Avatar size={48} from="#4F7CC4" to="#33599E" />
        </>
      ),
    },
    {
      name: "App covers",
      note: "real icon (src) · gradient fallback",
      render: () => (
        <>
          <AppCover size={64} radius={16} src={SAMPLE_ICON} alt="sample app" />
          <AppCover size={64} radius={16} from="#E8804F" to="#D85C3A" />
          <AppCover size={64} radius={16} from="#3FA9A0" to="#2B7E77" />
        </>
      ),
    },
  ],
};

const appRowEntry: ComponentEntry = {
  id: "app-row",
  name: "App row",
  codeName: "AppRow",
  description:
    "The shelf list unit — icon, serif name, dust metadata, gilt rating, and a trailing action. Used across Discover, Search and shelves.",
  stories: [
    {
      name: "Ranked + shelf action",
      note: "trending list",
      render: () => (
        <div className="flex w-full max-w-[640px] flex-col gap-3">
          <AppRow
            rank={1}
            name="Cadence — habit tracker"
            meta="Health · LOOK FOR: the streak-repair moment"
            iconUrl={SAMPLE_ICON}
            rating={4.5}
            trailing={
              <Button variant="outline" size="sm">
                + Shelf
              </Button>
            }
          />
          <AppRow
            rank={2}
            name="Arc — browser"
            meta="Tools · LOOK FOR: how it hides the address bar"
            coverFrom="#3A2A1A"
            coverTo="#5A4A38"
            rating={5}
            trailing={<Chip tone="green">Reviewed</Chip>}
          />
        </div>
      ),
    },
  ],
};

const appTileEntry: ComponentEntry = {
  id: "app-tile",
  name: "App tile",
  codeName: "AppTile",
  description: "Library grid unit — cover-forward, with a footer slot for a rating or a 'Brief ready' cue.",
  stories: [
    {
      name: "Reviewed vs. to-try",
      note: "footer slot",
      render: () => (
        <div className="flex gap-6">
          <AppTile
            name="Sunlit"
            category="Productivity"
            footer={<StarRating value={4.5} size={14} />}
          />
          <AppTile
            name="Raycast"
            category="Dev tools"
            coverFrom="#E8804F"
            coverTo="#D85C3A"
            footer={
              <span className="font-sans text-[13px] font-semibold text-gloss-green">
                Brief ready →
              </span>
            }
          />
        </div>
      ),
    },
  ],
};

const statEntry: ComponentEntry = {
  id: "stat-block",
  name: "Stat block",
  codeName: "StatBlock",
  description: "A big Newsreader numeral over a quiet label — used on Profile and Library headers.",
  stories: [
    {
      name: "Row of stats",
      render: () => (
        <div className="flex gap-12">
          <StatBlock value="47" label="apps reviewed" />
          <StatBlock value="4.1" label="avg taste rating" />
          <StatBlock value="9" label="week streak" />
        </div>
      ),
    },
  ],
};

export const dataDisplayEntries: ComponentEntry[] = [
  ratingEntry,
  avatarEntry,
  appRowEntry,
  appTileEntry,
  statEntry,
];
