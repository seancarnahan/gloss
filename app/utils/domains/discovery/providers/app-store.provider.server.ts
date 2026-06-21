import { fetchJson } from "~/utils/http.server";
import {
  APP_STORE_SEARCH_URL,
  APP_STORE_TRENDING_URL,
  APP_STORE_GENRE_RSS_URL,
  DISCOVERY_COUNTRY,
  DISCOVERY_TIMEOUT_MS,
} from "../constants";
import type { DiscoveredApp, DiscoveryProvider } from "../types";

/**
 * App Store discovery provider. The ONLY file that talks to the external app
 * service or knows its response shape. Implements the DiscoveryProvider
 * contract, so the service stays agnostic to where apps come from.
 */

// Raw shapes from the two App Store endpoints — private to this file.
type ItunesSearchResponse = { resultCount: number; results: ItunesResult[] };
type ItunesResult = {
  trackId: number;
  trackName: string;
  sellerName: string;
  primaryGenreName?: string;
  artworkUrl512?: string;
  artworkUrl100?: string;
  trackViewUrl?: string;
  description?: string;
};
type RssResponse = { feed: { results: RssApp[] } };
type RssApp = {
  id: string;
  name: string;
  artistName: string;
  artworkUrl100?: string;
  url?: string;
  genres?: { name: string }[];
};
// Legacy genre RSS — verbose entry shape (per-category top charts).
type LegacyRssResponse = { feed: { entry?: LegacyEntry | LegacyEntry[] } };
type LegacyEntry = {
  "im:name": { label: string };
  "im:artist": { label: string };
  "im:image": { label: string }[];
  id: { label?: string; attributes?: { "im:id"?: string } };
  category?: { attributes?: { label?: string } };
};

const truncate = (value: string | undefined, max: number): string | null => {
  if (!value) return null;
  const trimmed = value.trim();
  return trimmed.length <= max ? trimmed : `${trimmed.slice(0, max - 1)}…`;
};

const mapSearchResult = (r: ItunesResult): DiscoveredApp => ({
  externalId: String(r.trackId),
  source: "app_store",
  name: r.trackName,
  maker: r.sellerName,
  category: r.primaryGenreName ?? null,
  iconUrl: r.artworkUrl512 ?? r.artworkUrl100 ?? null,
  url: r.trackViewUrl ?? null,
  blurb: truncate(r.description, 200),
});

const mapRssApp = (r: RssApp): DiscoveredApp => ({
  externalId: r.id,
  source: "app_store",
  name: r.name,
  maker: r.artistName,
  category: r.genres?.[0]?.name ?? null,
  iconUrl: r.artworkUrl100 ?? null,
  url: r.url ?? null,
  blurb: null,
});

const mapLegacyEntry = (e: LegacyEntry): DiscoveredApp => {
  const images = e["im:image"] ?? [];
  return {
    externalId: e.id.attributes?.["im:id"] ?? "",
    source: "app_store",
    name: e["im:name"].label,
    maker: e["im:artist"].label,
    category: e.category?.attributes?.label ?? null,
    iconUrl: images[images.length - 1]?.label ?? null,
    url: e.id.label ?? null,
    blurb: null,
  };
};

const createAppStoreProvider = (): DiscoveryProvider => {
  const search = async (params: {
    query: string;
    limit: number;
  }): Promise<DiscoveredApp[]> => {
    const url =
      `${APP_STORE_SEARCH_URL}?term=${encodeURIComponent(params.query)}` +
      `&entity=software&country=${DISCOVERY_COUNTRY}&limit=${params.limit}`;
    const data = await fetchJson<ItunesSearchResponse>(url, {
      timeoutMs: DISCOVERY_TIMEOUT_MS,
    });
    return data.results.map(mapSearchResult);
  };

  const trending = async (params: {
    limit: number;
  }): Promise<DiscoveredApp[]> => {
    const url = `${APP_STORE_TRENDING_URL}/${params.limit}/apps.json`;
    const data = await fetchJson<RssResponse>(url, {
      timeoutMs: DISCOVERY_TIMEOUT_MS,
    });
    return data.feed.results.map(mapRssApp);
  };

  const trendingByGenre = async (params: {
    genreId: number;
    limit: number;
  }): Promise<DiscoveredApp[]> => {
    const url = `${APP_STORE_GENRE_RSS_URL}/limit=${params.limit}/genre=${params.genreId}/json`;
    const data = await fetchJson<LegacyRssResponse>(url, {
      timeoutMs: DISCOVERY_TIMEOUT_MS,
    });
    const entry = data.feed.entry;
    const entries = Array.isArray(entry) ? entry : entry ? [entry] : [];
    return entries.map(mapLegacyEntry);
  };

  return { id: "app_store", search, trending, trendingByGenre };
};

export { createAppStoreProvider };
