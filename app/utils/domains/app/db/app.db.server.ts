import { db } from "~/utils/db.server";
import type { AppSummary } from "../types";

/**
 * Data layer for the App domain. The ONLY file that touches `db.app`.
 * (Supersedes the direct `db` calls in app/models/app.server.ts.)
 */

type FindByCategoriesParams = {
  categories: string[];
  limit: number;
};

type UpsertAppParams = {
  slug: string;
  name: string;
  maker: string;
  category: string;
  coverFrom: string;
  coverTo: string;
  externalId: string | null;
  source: string | null;
  iconUrl: string | null;
  sourceUrl: string | null;
};

type AppDatabase = {
  /** Apps in the given categories (any, if empty), trending first. */
  findByCategories: (params: FindByCategoriesParams) => Promise<AppSummary[]>;
  /** Trending apps (trendRank set), lowest rank first. */
  findTrending: (limit: number) => Promise<AppSummary[]>;
  /** Create or update an app by slug (idempotent import). Leaves trendRank alone. */
  upsertBySlug: (params: UpsertAppParams) => Promise<AppSummary>;
  /** Of the given externalIds (from one source), which are already in the catalog. */
  findExistingExternalIds: (
    source: string,
    externalIds: string[],
  ) => Promise<string[]>;
};

const APP_SUMMARY_SELECT = {
  id: true,
  slug: true,
  name: true,
  category: true,
  iconUrl: true,
  coverFrom: true,
  coverTo: true,
} as const;

const createAppDatabase = (): AppDatabase => {
  const findByCategories = async (
    params: FindByCategoriesParams,
  ): Promise<AppSummary[]> => {
    const { categories, limit } = params;
    return db.app.findMany({
      where: categories.length > 0 ? { category: { in: categories } } : {},
      take: limit,
      // Trending (lower rank) first; non-trending fall to the end.
      orderBy: [{ trendRank: "asc" }, { createdAt: "desc" }],
      select: APP_SUMMARY_SELECT,
    });
  };

  const findTrending = async (limit: number): Promise<AppSummary[]> => {
    return db.app.findMany({
      where: { trendRank: { not: null } },
      take: limit,
      orderBy: { trendRank: "asc" },
      select: APP_SUMMARY_SELECT,
    });
  };

  const upsertBySlug = async (
    params: UpsertAppParams,
  ): Promise<AppSummary> => {
    const { slug, ...fields } = params;
    return db.app.upsert({
      where: { slug },
      // Refresh source metadata on re-import; never clobber trendRank/reviews.
      update: fields,
      create: { slug, ...fields },
      select: APP_SUMMARY_SELECT,
    });
  };

  const findExistingExternalIds = async (
    source: string,
    externalIds: string[],
  ): Promise<string[]> => {
    if (externalIds.length === 0) return [];
    const rows = await db.app.findMany({
      where: { source, externalId: { in: externalIds } },
      select: { externalId: true },
    });
    return rows
      .map((row) => row.externalId)
      .filter((id): id is string => id !== null);
  };

  return {
    findByCategories,
    findTrending,
    upsertBySlug,
    findExistingExternalIds,
  };
};

export type { AppDatabase, UpsertAppParams };
export { createAppDatabase };
