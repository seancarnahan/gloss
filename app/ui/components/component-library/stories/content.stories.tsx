import { BriefCard } from "~/ui/components/component-library/common/content/brief-card";
import { ReviewCard } from "~/ui/components/component-library/common/content/review-card";
import type { ComponentEntry } from "../story-types";

const briefEntry: ComponentEntry = {
  id: "brief-card",
  name: "Brief card",
  codeName: "BriefCard",
  description:
    "The AI 'what to look for' brief — Gloss's differentiator. A brass-tinted card with a left rule that hands you a lens before you open the app.",
  stories: [
    {
      name: "Three-point brief",
      note: "hook + look-fors",
      render: () => (
        <div className="w-full max-w-[820px]">
          <BriefCard
            hook="Sunlit's whole bet is the first morning. Don't judge the feature list — watch how it earns your first plan before asking for anything."
            points={[
              "Time to value — how many taps until you feel something useful happened?",
              "The ask — when does it want notifications, signup, or payment?",
              "One to steal — the single interaction you'd put in your own product.",
            ]}
          />
        </div>
      ),
    },
  ],
};

const reviewEntry: ComponentEntry = {
  id: "review-card",
  name: "Review card",
  codeName: "ReviewCard",
  description: "A logged verdict — a serif quote with a green left rule and the reviewer beneath.",
  stories: [
    {
      name: "From your circle",
      note: "quote + author",
      render: () => (
        <div className="flex w-full max-w-[760px] gap-10">
          <ReviewCard
            quote='"The pre-filled first plan is the smartest onboarding move I&apos;ve seen this year. Stealing it."'
            author="Mathew Olsen"
            meta="★★★★★ · 2 days ago"
          />
          <ReviewCard
            quote='"The restraint is the point. It does one thing at 7am and gets out of the way. Rare."'
            author="Devin Park"
            meta="★★★★½ · 1 week ago"
            avatarFrom="#7E6CE0"
            avatarTo="#5B49C4"
          />
        </div>
      ),
    },
  ],
};

export const contentEntries: ComponentEntry[] = [briefEntry, reviewEntry];
