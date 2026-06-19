import type { ShelfStatus } from "@prisma/client";
import { db } from "~/utils/db.server";

/** Data layer for apps + their briefs/reviews. Queries live here, not in routes. */

export function listTrendingApps() {
  return db.app.findMany({
    where: { trendRank: { not: null } },
    orderBy: { trendRank: "asc" },
    include: { brief: true },
  });
}

export function getAppBySlug(slug: string) {
  return db.app.findUnique({
    where: { slug },
    include: {
      brief: true,
      reviews: {
        orderBy: { createdAt: "desc" },
        include: { user: true },
      },
    },
  });
}

export function getShelf(userId: string, status?: ShelfStatus) {
  return db.shelfItem.findMany({
    where: { userId, ...(status ? { status } : {}) },
    include: { app: true },
    orderBy: { updatedAt: "desc" },
  });
}

export function tagsToArray(tags: string): string[] {
  return tags
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
}
