import { createAppDatabase } from "../db/app.db.server";
import type { AppDatabase } from "../db/app.db.server";
import type { AppSummary } from "../types";
import { slugify, gradientFor } from "../helpers/app-import";

/**
 * App domain service: read/orchestration surface over the app db layer.
 * Other domains that need app data call THIS, never the db layer or Prisma.
 */

/**
 * What an importer hands us to persist an external app. App-domain owned (not
 * the discovery domain's DiscoveredApp), so the App domain stays decoupled from
 * any particular source — callers map their result into this shape.
 */
type ImportAppInput = {
  name: string;
  maker: string;
  category?: string | null;
  externalId?: string | null;
  source?: string | null;
  iconUrl?: string | null;
  sourceUrl?: string | null;
};

type AppService = {
  /**
   * Apps to feature for a set of taste categories. Falls back to trending
   * when no categories are given (e.g. the user skipped taste selection).
   */
  getWeekly: (input: {
    categories: string[];
    limit: number;
  }) => Promise<AppSummary[]>;
  /** Persist an external app into the catalog (idempotent by slug). */
  importApp: (input: ImportAppInput) => Promise<AppSummary>;
  /** Which of these external ids (from a source) are already in the catalog. */
  getImportedExternalIds: (
    source: string,
    externalIds: string[],
  ) => Promise<string[]>;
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

  const importApp = async (input: ImportAppInput): Promise<AppSummary> => {
    const slug = slugify(input.name);
    const cover = gradientFor(input.externalId ?? slug);
    return appDb.upsertBySlug({
      slug,
      name: input.name,
      maker: input.maker,
      category: input.category ?? "Uncategorized",
      coverFrom: cover.from,
      coverTo: cover.to,
      externalId: input.externalId ?? null,
      source: input.source ?? null,
      iconUrl: input.iconUrl ?? null,
      sourceUrl: input.sourceUrl ?? null,
    });
  };

  const getImportedExternalIds = (
    source: string,
    externalIds: string[],
  ): Promise<string[]> => appDb.findExistingExternalIds(source, externalIds);

  return { getWeekly, importApp, getImportedExternalIds };
};

export type { AppService, ImportAppInput };
export { createAppService };
