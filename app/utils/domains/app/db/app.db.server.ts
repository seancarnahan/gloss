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

type AppDatabase = {
  /** Apps in the given categories (any, if empty), trending first. */
  findByCategories: (params: FindByCategoriesParams) => Promise<AppSummary[]>;
  /** Trending apps (trendRank set), lowest rank first. */
  findTrending: (limit: number) => Promise<AppSummary[]>;
};

const APP_SUMMARY_SELECT = {
  id: true,
  slug: true,
  name: true,
  category: true,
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

  return { findByCategories, findTrending };
};

export type { AppDatabase };
export { createAppDatabase };
