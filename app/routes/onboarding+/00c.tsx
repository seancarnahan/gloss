import { useState } from "react";
import { json } from "@remix-run/node";
import { Link, useLoaderData } from "@remix-run/react";
import { Eyebrow } from "~/ui/components/component-library/common/foundations/eyebrow";
import { Button } from "~/ui/components/component-library/common/controls/button";
import { Card } from "~/ui/components/component-library/common/foundations/card";
import { Avatar } from "~/ui/components/component-library/common/data-display/avatar";
import { OnboardingSplit } from "~/ui/components/onboarding/onboarding-split";
import { createUserService } from "~/utils/domains/user/services/user.service.server";
import { SUGGESTED_TASTEMAKER_LIMIT } from "~/utils/domains/user/constants";
import { getCurrentUserId } from "~/utils/session.server";

// Deterministic avatar gradients so each person reads as a distinct face.
const AVATARS = [
  { from: "#C9A57A", to: "#A8703A" },
  { from: "#8B7FE8", to: "#5B49C4" },
  { from: "#5B8DEF", to: "#3A5FCD" },
  { from: "#6FB58C", to: "#409D69" },
  { from: "#E0907A", to: "#C2563C" },
  { from: "#7AA7C9", to: "#4F7CC4" },
];

export const loader = async () => {
  const userId = await getCurrentUserId();
  const tastemakers = userId
    ? await createUserService().getSuggestedTastemakers(
        userId,
        SUGGESTED_TASTEMAKER_LIMIT,
      )
    : [];
  return json({ tastemakers });
};

export default function OnboardingCircle() {
  const { tastemakers } = useLoaderData<typeof loader>();
  // Follows are NOT persisted yet — this is purely visual for now.
  const [following, setFollowing] = useState<string[]>([]);

  const toggle = (id: string) =>
    setFollowing((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  return (
    <OnboardingSplit>
      <Eyebrow>Step 2 of 2 · Find your circle</Eyebrow>
      <h2 className="mt-3 font-serif text-[42px] font-medium leading-[1.05] text-gloss-ink">
        Read alongside a few people.
      </h2>
      <p className="mt-2 font-serif text-[18px] italic text-gloss-quill">
        Their reviews show up next to yours. Follow a few to start.
      </p>

      <ul className="mt-7 flex flex-col gap-3">
        {tastemakers.map((person, i) => {
          const isFollowing = following.includes(person.id);
          const avatar = AVATARS[i % AVATARS.length];
          return (
            <li key={person.id}>
              <Card className="flex items-center gap-4 p-4">
                <Avatar size={44} from={avatar.from} to={avatar.to} />
                <div className="min-w-0 flex-1">
                  <p className="font-serif text-[17px] font-semibold text-gloss-ink">
                    {person.name}
                  </p>
                  <p className="font-sans text-[13px] text-gloss-dust">
                    {person.headline} · {person.reviewCount} reviews
                  </p>
                </div>
                <Button
                  size="sm"
                  variant={isFollowing ? "primary" : "outline"}
                  onClick={() => toggle(person.id)}
                  className="shrink-0"
                >
                  {isFollowing ? "Following" : "Follow"}
                </Button>
              </Card>
            </li>
          );
        })}
      </ul>

      <div className="mt-8 flex items-center gap-5">
        <Button asChild>
          <Link to="/onboarding/00d">Build my first weekly →</Link>
        </Button>
        <Link
          to="/onboarding/00d"
          className="font-sans text-[14px] text-gloss-dust transition-colors hover:text-gloss-ink-soft"
        >
          Skip for now
        </Link>
      </div>
    </OnboardingSplit>
  );
}
