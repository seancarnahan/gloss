import { useState } from "react";
import type { ActionFunctionArgs } from "@remix-run/node";
import { json, redirect } from "@remix-run/node";
import { Form, Link, useLoaderData } from "@remix-run/react";
import { Eyebrow } from "~/ui/components/component-library/common/foundations/eyebrow";
import { Button } from "~/ui/components/component-library/common/controls/button";
import { FilterChip } from "~/ui/components/component-library/common/controls/filter-chip";
import { OnboardingSplit } from "~/ui/components/onboarding/onboarding-split";
import { ONBOARDING_CATEGORIES } from "~/utils/domains/user/constants";
import { createUserService } from "~/utils/domains/user/services/user.service.server";
import { getCurrentUserId } from "~/utils/session.server";

export const loader = async () => {
  const userId = await getCurrentUserId();
  let selected: string[] = [];
  if (userId) {
    const prefs = await createUserService().getPreferences(userId);
    if (prefs.ok) selected = prefs.value.categories;
  }
  return json({ categories: ONBOARDING_CATEGORIES, selected });
};

export const action = async ({ request }: ActionFunctionArgs) => {
  const userId = await getCurrentUserId();
  const form = await request.formData();
  const categories = form.getAll("category").map(String);
  if (userId) {
    await createUserService().saveTaste({ userId, categories });
  }
  return redirect("/onboarding/00c");
};

export default function OnboardingTaste() {
  const { categories, selected } = useLoaderData<typeof loader>();
  const [picked, setPicked] = useState<string[]>(selected);

  const toggle = (category: string) =>
    setPicked((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category],
    );

  return (
    <OnboardingSplit>
      <Eyebrow>Step 1 of 2 · Set your taste</Eyebrow>
      <h2 className="mt-3 font-serif text-[42px] font-medium leading-[1.05] text-gloss-ink">
        What kind of apps do you want to read?
      </h2>
      <p className="mt-2 font-serif text-[18px] italic text-gloss-quill">
        Pick a few — we&apos;ll tune your weekly from these.
      </p>

      <Form method="post" className="mt-7">
        <div className="flex flex-wrap gap-2.5">
          {categories.map((category) => (
            <FilterChip
              key={category}
              tone="green"
              active={picked.includes(category)}
              onClick={() => toggle(category)}
            >
              {category}
            </FilterChip>
          ))}
        </div>

        {picked.map((category) => (
          <input key={category} type="hidden" name="category" value={category} />
        ))}

        <div className="mt-8 flex items-center gap-5">
          <Button type="submit">Build my first weekly →</Button>
          <Link
            to="/onboarding/00c"
            className="font-sans text-[14px] text-gloss-dust transition-colors hover:text-gloss-ink-soft"
          >
            Skip for now
          </Link>
        </div>
      </Form>
    </OnboardingSplit>
  );
}
