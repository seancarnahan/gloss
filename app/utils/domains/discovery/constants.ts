/**
 * Discovery domain constants. Endpoints + tuning for the external app sources.
 * Kept here so swapping a base URL or limit never touches provider logic.
 */

// App Store / iTunes Search API — free, no auth. Good default external source.
const APP_STORE_SEARCH_URL = "https://itunes.apple.com/search";
// Apple Marketing Tools RSS — free, no auth. Used for "trending".
const APP_STORE_TRENDING_URL =
  "https://rss.applemarketingtools.com/api/v2/us/apps/top-free";

const DISCOVERY_COUNTRY = "us";
const DISCOVERY_DEFAULT_LIMIT = 20;
const DISCOVERY_MAX_LIMIT = 50;
const DISCOVERY_TIMEOUT_MS = 6000;

export {
  APP_STORE_SEARCH_URL,
  APP_STORE_TRENDING_URL,
  DISCOVERY_COUNTRY,
  DISCOVERY_DEFAULT_LIMIT,
  DISCOVERY_MAX_LIMIT,
  DISCOVERY_TIMEOUT_MS,
};
