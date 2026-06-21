/**
 * Cross-layer types for the discovery domain.
 *
 * DiscoveryProvider is the contract that ISOLATES the external app source: the
 * service depends only on this interface, so the concrete API (App Store today,
 * Product Hunt or a mock tomorrow) is swappable without touching domain logic.
 */

/** Which external source a result came from. */
type DiscoverySource = "app_store";

/** A normalized app result from any external source. */
type DiscoveredApp = {
  externalId: string;
  source: DiscoverySource;
  name: string;
  maker: string;
  category: string | null;
  iconUrl: string | null;
  url: string | null;
  blurb: string | null;
};

type DiscoverySearchParams = {
  query: string;
  limit?: number;
};

/** The swappable external-connection contract. Implemented in providers/. */
type DiscoveryProvider = {
  /** Stable id for logging + result tagging. */
  readonly id: DiscoverySource;
  search: (params: { query: string; limit: number }) => Promise<DiscoveredApp[]>;
  trending: (params: { limit: number }) => Promise<DiscoveredApp[]>;
  trendingByGenre: (params: {
    genreId: number;
    limit: number;
  }) => Promise<DiscoveredApp[]>;
};

export type {
  DiscoverySource,
  DiscoveredApp,
  DiscoverySearchParams,
  DiscoveryProvider,
};
