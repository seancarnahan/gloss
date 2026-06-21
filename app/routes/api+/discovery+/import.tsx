import type { ActionFunctionArgs } from "@remix-run/node";
import { json } from "@remix-run/node";
import { createAppService } from "~/utils/domains/app/services/app.service.server";

/**
 * POST /api/discovery/import
 * Persists a discovered app into the catalog. Cross-domain wiring: it maps the
 * posted result into the App domain's ImportAppInput and calls the App SERVICE
 * (the table's owner) — it never touches the app db or the discovery provider.
 */
export const action = async ({ request }: ActionFunctionArgs) => {
  if (request.method !== "POST") {
    return json({ error: "method_not_allowed" }, { status: 405 });
  }

  const form = await request.formData();
  const field = (key: string): string | null => {
    const value = form.get(key);
    return value ? String(value) : null;
  };

  const name = field("name");
  if (!name) return json({ error: "name_required" }, { status: 400 });

  const app = await createAppService().importApp({
    name,
    maker: field("maker") ?? "Unknown",
    category: field("category"),
    externalId: field("externalId"),
    source: field("source"),
    iconUrl: field("iconUrl"),
    sourceUrl: field("url"),
  });

  return json({ app });
};
