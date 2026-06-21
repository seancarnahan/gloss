import type { Result } from "~/utils/result";
import { ok, err } from "~/utils/result";
import { createAppStoreProvider } from "../providers/app-store.provider.server";
import type {
  DiscoveredApp,
  DiscoveryProvider,
  DiscoverySearchParams,
} from "../types";
import {
  DISCOVERY_DEFAULT_LIMIT,
  DISCOVERY_MAX_LIMIT,
  TRENDING_CATEGORIES,
  TRENDING_PER_CATEGORY,
} from "../constants";

/**
 * Discovery service: find + search for apps via an external source. Owns no
 * tables — it owns the external CONNECTION (through an injected provider). The
 * concrete provider is swappable for tests or a different API. Provider throws
 * (network/timeout) are wrapped into a Result so callers never see exceptions.
 */

type DiscoveryError = "empty_query" | "provider_unavailable";

/** A trending block for one category. */
type CategorySection = {
  category: string;
  apps: DiscoveredApp[];
};

type DiscoveryService = {
  search: (
    params: DiscoverySearchParams,
  ) => Promise<Result<DiscoveredApp[], DiscoveryError>>;
  getTrending: (
    limit?: number,
  ) => Promise<Result<DiscoveredApp[], DiscoveryError>>;
  /** Trending top charts grouped by category (for the Discover home). */
  getTrendingByCategory: () => Promise<
    Result<CategorySection[], DiscoveryError>
  >;
};

const createDiscoveryService = (
  provider: DiscoveryProvider = createAppStoreProvider(),
): DiscoveryService => {
  const clampLimit = (limit: number | undefined): number =>
    Math.min(Math.max(1, limit ?? DISCOVERY_DEFAULT_LIMIT), DISCOVERY_MAX_LIMIT);

  const search = async (
    params: DiscoverySearchParams,
  ): Promise<Result<DiscoveredApp[], DiscoveryError>> => {
    const query = params.query.trim();
    if (!query) return err("empty_query");
    try {
      const results = await provider.search({
        query,
        limit: clampLimit(params.limit),
      });
      return ok(results);
    } catch {
      return err("provider_unavailable");
    }
  };

  const getTrending = async (
    limit?: number,
  ): Promise<Result<DiscoveredApp[], DiscoveryError>> => {
    try {
      const results = await provider.trending({ limit: clampLimit(limit) });
      return ok(results);
    } catch {
      return err("provider_unavailable");
    }
  };

  const getTrendingByCategory = async (): Promise<
    Result<CategorySection[], DiscoveryError>
  > => {
    try {
      const sections = await Promise.all(
        TRENDING_CATEGORIES.map(async (cat) => ({
          category: cat.label,
          apps: await provider.trendingByGenre({
            genreId: cat.genreId,
            limit: TRENDING_PER_CATEGORY,
          }),
        })),
      );
      // Drop any category that came back empty.
      return ok(sections.filter((s) => s.apps.length > 0));
    } catch {
      return err("provider_unavailable");
    }
  };

  return { search, getTrending, getTrendingByCategory };
};

export type { DiscoveryService, DiscoveryError, CategorySection };
export { createDiscoveryService };
