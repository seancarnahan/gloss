/**
 * Cross-layer types for the user domain (shared by db + service + callers).
 * Layer-private types (db params, service errors) stay colocated in their files.
 */

/** Parsed shape of User.preferences (stored as a JSON string blob). */
type UserPreferences = {
  categories: string[];
};

/** A person suggested to follow during onboarding (00c) — a view model. */
type Tastemaker = {
  id: string;
  name: string;
  /** Short role line, e.g. "Design lead" (sourced from the user's bio). */
  headline: string;
  reviewCount: number;
};

const EMPTY_PREFERENCES: UserPreferences = { categories: [] };

export type { UserPreferences, Tastemaker };
export { EMPTY_PREFERENCES };
