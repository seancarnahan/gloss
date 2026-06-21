import { json } from "@remix-run/node";
import { Link, useLoaderData } from "@remix-run/react";
import { Eyebrow } from "~/ui/components/component-library/common/foundations/eyebrow";
import { Button } from "~/ui/components/component-library/common/controls/button";
import { Card } from "~/ui/components/component-library/common/foundations/card";
import { AppCover } from "~/ui/components/component-library/common/data-display/app-cover";
import { GlossMark } from "~/ui/components/onboarding/onboarding-split";
import { createOnboardingService } from "~/utils/domains/onboarding/services/onboarding.service.server";
import { getCurrentUserId } from "~/utils/session.server";

const COUNT_WORDS = [
  "Zero", "One", "Two", "Three", "Four", "Five",
  "Six", "Seven", "Eight", "Nine", "Ten",
];

const countWord = (n: number): string => COUNT_WORDS[n] ?? String(n);

/** "productivity, dev tools and design" from the selected categories. */
const listPhrase = (items: string[]): string => {
  const lower = items.map((c) => c.toLowerCase());
  if (lower.length === 0) return "what's trending right now";
  if (lower.length === 1) return lower[0];
  if (lower.length === 2) return `${lower[0]} and ${lower[1]}`;
  return `${lower.slice(0, -1).join(", ")} and ${lower[lower.length - 1]}`;
};

export const loader = async () => {
  const userId = await getCurrentUserId();
  const weekly = userId
    ? await createOnboardingService().getWeeklyForUser(userId, 6)
    : { categories: [], apps: [] };
  return json(weekly);
};

export default function OnboardingReady() {
  const { categories, apps } = useLoaderData<typeof loader>();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gloss-parchment px-6 py-16 text-center">
      <GlossMark size={56} />

      <p className="mt-7">
        <Eyebrow>Your first weekly is ready</Eyebrow>
      </p>
      <h1 className="mt-3 font-serif text-[52px] font-medium leading-[1.04] text-gloss-ink">
        {countWord(apps.length)} apps, briefed and waiting.
      </h1>
      <p className="mt-3 max-w-[480px] font-serif text-[19px] italic leading-[1.5] text-gloss-quill">
        Tuned to {listPhrase(categories)}. Read one tonight and leave your first
        note.
      </p>

      <div className="mt-8 grid w-full max-w-[680px] grid-cols-2 gap-3 sm:grid-cols-3">
        {apps.map((app) => (
          <Card key={app.id} className="flex items-center gap-3 p-4 text-left">
            <AppCover
              size={40}
              radius={10}
              src={app.iconUrl}
              alt={app.name}
              from={app.coverFrom ?? undefined}
              to={app.coverTo ?? undefined}
            />
            <div className="min-w-0">
              <p className="truncate font-serif text-[16px] font-semibold text-gloss-ink">
                {app.name.split(" — ")[0]}
              </p>
              <p className="font-sans text-[13px] text-gloss-dust">
                {app.category}
              </p>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-9">
        <Button asChild size="lg">
          <Link to="/component-library">Open Gloss →</Link>
        </Button>
      </div>
    </div>
  );
}
