import { createUserService } from "~/utils/domains/user/services/user.service.server";
import type { UserService } from "~/utils/domains/user/services/user.service.server";
import { createAppService } from "~/utils/domains/app/services/app.service.server";
import type { AppService } from "~/utils/domains/app/services/app.service.server";
import type { AppSummary } from "~/utils/domains/app/types";

/**
 * Onboarding is a thin ORCHESTRATOR domain: it owns no tables. It composes the
 * user and app domains through their SERVICES (never their db layers) to build
 * the cross-domain views the onboarding flow needs — the "call the owning
 * service, don't reach into its tables" rule in action.
 */

type WeeklyForUser = {
  categories: string[];
  apps: AppSummary[];
};

type OnboardingService = {
  /** The "first weekly" (00d): apps tuned to the user's saved taste. */
  getWeeklyForUser: (userId: string, limit: number) => Promise<WeeklyForUser>;
};

const createOnboardingService = (
  userService: UserService = createUserService(),
  appService: AppService = createAppService(),
): OnboardingService => {
  const getWeeklyForUser = async (
    userId: string,
    limit: number,
  ): Promise<WeeklyForUser> => {
    const prefs = await userService.getPreferences(userId);
    const categories = prefs.ok ? prefs.value.categories : [];
    const apps = await appService.getWeekly({ categories, limit });
    return { categories, apps };
  };

  return { getWeeklyForUser };
};

export type { OnboardingService, WeeklyForUser };
export { createOnboardingService };
