import { createAppDatabase } from "../db/app.db.server";
import type { AppDatabase } from "../db/app.db.server";
import type { AppSummary } from "../types";

/**
 * App domain service: read/orchestration surface over the app db layer.
 * Other domains that need app data call THIS, never the db layer or Prisma.
 */

type AppService = {
  /**
   * Apps to feature for a set of taste categories. Falls back to trending
   * when no categories are given (e.g. the user skipped taste selection).
   */
  getWeekly: (input: {
    categories: string[];
    limit: number;
  }) => Promise<AppSummary[]>;
};

const createAppService = (
  appDb: AppDatabase = createAppDatabase(),
): AppService => {
  const getWeekly = async (input: {
    categories: string[];
    limit: number;
  }): Promise<AppSummary[]> => {
    if (input.categories.length === 0) {
      return appDb.findTrending(input.limit);
    }
    return appDb.findByCategories({
      categories: input.categories,
      limit: input.limit,
    });
  };

  return { getWeekly };
};

export type { AppService };
export { createAppService };
