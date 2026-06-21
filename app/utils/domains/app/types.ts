/** A compact app card view model used across discovery + onboarding. */
type AppSummary = {
  id: string;
  slug: string;
  name: string;
  category: string;
  iconUrl: string | null;
  coverFrom: string | null;
  coverTo: string | null;
};

export type { AppSummary };
