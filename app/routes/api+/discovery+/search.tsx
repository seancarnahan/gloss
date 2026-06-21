import type { LoaderFunctionArgs } from "@remix-run/node";
import { json } from "@remix-run/node";
import { createDiscoveryService } from "~/utils/domains/discovery/services/discovery.service.server";

/**
 * GET /api/discovery/search?q=<term>
 * Resource route — pure HTTP wiring. With a query it searches; without one it
 * returns trending. Holds no domain logic and never imports the provider.
 */
export const loader = async ({ request }: LoaderFunctionArgs) => {
  const q = new URL(request.url).searchParams.get("q") ?? "";
  const discovery = createDiscoveryService();

  const result = q.trim()
    ? await discovery.search({ query: q })
    : await discovery.getTrending();

  if (!result.ok) {
    const status = result.error === "empty_query" ? 400 : 502;
    return json({ error: result.error, apps: [] }, { status });
  }

  return json({ apps: result.value });
};
