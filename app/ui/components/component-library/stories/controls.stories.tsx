import { Search, X, Plus, BookMarked } from "lucide-react";
import { Button } from "~/ui/components/component-library/common/controls/button";
import { Chip } from "~/ui/components/component-library/common/controls/chip";
import { Input } from "~/ui/components/component-library/common/controls/input";
import type { ComponentEntry } from "../story-types";

const buttonEntry: ComponentEntry = {
  id: "button",
  name: "Button",
  codeName: "Button",
  description:
    "Three tiers chosen by importance, not frequency. Green is reserved for one act — shelving an app — so there's only ever one green button per view.",
  stories: [
    {
      name: "Variants",
      note: "primary · outline · ghost",
      render: () => (
        <>
          <Button variant="primary">Add to shelf</Button>
          <Button variant="outline">Open app</Button>
          <Button variant="ghost">Skip for now</Button>
        </>
      ),
    },
    {
      name: "With icon",
      note: "16px · leads the label",
      render: () => (
        <>
          <Button variant="primary">
            <BookMarked className="h-4 w-4" />
            Reading now
          </Button>
          <Button variant="outline">
            <Plus className="h-4 w-4" />
            Log an app
          </Button>
        </>
      ),
    },
    {
      name: "Sizes",
      note: "sm · md · lg",
      render: () => (
        <>
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </>
      ),
    },
    {
      name: "Disabled",
      note: "50% · non-interactive",
      render: () => (
        <Button variant="primary" disabled>
          Add to shelf
        </Button>
      ),
    },
  ],
};

const inputEntry: ComponentEntry = {
  id: "input",
  name: "Input",
  codeName: "Input",
  description: "Text / search field on the shared control chassis — leaf ground, leather hairline.",
  stories: [
    {
      name: "Search",
      note: "leading icon",
      render: () => (
        <Input
          icon={<Search className="h-4 w-4" />}
          placeholder="Search every app…"
          containerClassName="w-72"
        />
      ),
    },
    {
      name: "With clear",
      note: "icon + trailing slot",
      render: () => (
        <Input
          icon={<Search className="h-4 w-4" />}
          defaultValue="habit tracker"
          trailing={<X className="h-3.5 w-3.5 cursor-pointer" />}
          containerClassName="w-72"
        />
      ),
    },
  ],
};

const chipEntry: ComponentEntry = {
  id: "chip",
  name: "Chip",
  codeName: "Chip",
  description:
    "Shelf status and tags as tinted chips with a dot — readable and quiet, never competing with the green.",
  stories: [
    {
      name: "Status",
      note: "reviewed · reading · to try",
      render: () => (
        <>
          <Chip tone="green">Reviewed</Chip>
          <Chip tone="amber">Reading now</Chip>
          <Chip tone="neutral">To try</Chip>
        </>
      ),
    },
    {
      name: "Tags",
      note: "no dot",
      render: () => (
        <>
          <Chip tone="tag">#onboarding</Chip>
          <Chip tone="tag">#empty-state</Chip>
          <Chip tone="tag">#paywall-timing</Chip>
        </>
      ),
    },
  ],
};

export const controlsEntries: ComponentEntry[] = [buttonEntry, inputEntry, chipEntry];
