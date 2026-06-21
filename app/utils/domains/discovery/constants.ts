/**
 * Discovery domain constants. Endpoints + tuning for the external app sources.
 * Kept here so swapping a base URL or limit never touches provider logic.
 */

// App Store / iTunes Search API — free, no auth. Good default external source.
const APP_STORE_SEARCH_URL = "https://itunes.apple.com/search";
// Apple Marketing Tools RSS — free, no auth. Used for overall "trending".
const APP_STORE_TRENDING_URL =
  "https://rss.applemarketingtools.com/api/v2/us/apps/top-free";
// Legacy iTunes RSS — supports a genre id, so we can get top charts per category.
const APP_STORE_GENRE_RSS_URL =
  "https://itunes.apple.com/us/rss/topfreeapplications";

const DISCOVERY_COUNTRY = "us";
const DISCOVERY_DEFAULT_LIMIT = 20;
const DISCOVERY_MAX_LIMIT = 50;
const DISCOVERY_TIMEOUT_MS = 6000;

// Categories featured on the Discover "trending" view, with App Store genre ids.
const TRENDING_CATEGORIES = [
  { label: "Productivity", genreId: 6007 },
  { label: "Health & Fitness", genreId: 6013 },
  { label: "Finance", genreId: 6015 },
  { label: "Graphics & Design", genreId: 6027 },
  { label: "Social", genreId: 6005 },
];
const TRENDING_PER_CATEGORY = 6;

export {
  APP_STORE_SEARCH_URL,
  APP_STORE_TRENDING_URL,
  APP_STORE_GENRE_RSS_URL,
  DISCOVERY_COUNTRY,
  DISCOVERY_DEFAULT_LIMIT,
  DISCOVERY_MAX_LIMIT,
  DISCOVERY_TIMEOUT_MS,
  TRENDING_CATEGORIES,
  TRENDING_PER_CATEGORY,
};
