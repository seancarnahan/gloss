/** Taste categories offered in onboarding (00b) and used to tune the weekly. */
const ONBOARDING_CATEGORIES = [
  "Productivity",
  "Health",
  "Dev tools",
  "AI",
  "Finance",
  "Design",
  "Social",
  "Consumer",
] as const;

type OnboardingCategory = (typeof ONBOARDING_CATEGORIES)[number];

/** How many tastemakers to suggest on the "find your circle" step (00c). */
const SUGGESTED_TASTEMAKER_LIMIT = 6;

export { ONBOARDING_CATEGORIES, SUGGESTED_TASTEMAKER_LIMIT };
export type { OnboardingCategory };
