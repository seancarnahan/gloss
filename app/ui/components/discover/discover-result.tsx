import { useFetcher } from "@remix-run/react";
import { AppRow } from "~/ui/components/component-library/common/data-display/app-row";
import { Button } from "~/ui/components/component-library/common/controls/button";
import { Chip } from "~/ui/components/component-library/common/controls/chip";
import type { DiscoveredApp } from "~/utils/domains/discovery/types";

/**
 * A single App Store result with an "Add to Gloss" action. Posts to the import
 * route via a fetcher (no navigation); shows "On Gloss" once it's in the catalog.
 */
export function DiscoverResult({
  app,
  imported,
}: {
  app: DiscoveredApp;
  imported: boolean;
}) {
  const fetcher = useFetcher<{ app?: { id: string } }>();
  const added = imported || Boolean(fetcher.data?.app);
  const adding = fetcher.state !== "idle";

  const meta = [app.maker, app.category].filter(Boolean).join(" · ");

  return (
    <AppRow
      name={app.name}
      meta={meta}
      iconUrl={app.iconUrl}
      trailing={
        added ? (
          <Chip tone="green">On Gloss</Chip>
        ) : (
          <fetcher.Form method="post" action="/api/discovery/import">
            <input type="hidden" name="name" value={app.name} />
            <input type="hidden" name="maker" value={app.maker} />
            <input type="hidden" name="category" value={app.category ?? ""} />
            <input type="hidden" name="externalId" value={app.externalId} />
            <input type="hidden" name="source" value={app.source} />
            <input type="hidden" name="iconUrl" value={app.iconUrl ?? ""} />
            <input type="hidden" name="url" value={app.url ?? ""} />
            <Button type="submit" size="sm" variant="outline" disabled={adding}>
              {adding ? "Adding…" : "Add to Gloss"}
            </Button>
          </fetcher.Form>
        )
      }
    />
  );
}
