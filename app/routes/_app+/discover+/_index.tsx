import type { LoaderFunctionArgs } from "@remix-run/node";
import { json } from "@remix-run/node";
import { Form, Link, useLoaderData, useNavigation } from "@remix-run/react";
import { Search } from "lucide-react";
import { createDiscoveryService } from "~/utils/domains/discovery/services/discovery.service.server";
import type { CategorySection } from "~/utils/domains/discovery/services/discovery.service.server";
import type { DiscoveredApp } from "~/utils/domains/discovery/types";
import { TRENDING_CATEGORIES } from "~/utils/domains/discovery/constants";
import { createAppService } from "~/utils/domains/app/services/app.service.server";
import { Eyebrow } from "~/ui/components/component-library/common/foundations/eyebrow";
import { Input } from "~/ui/components/component-library/common/controls/input";
import { FilterChip } from "~/ui/components/component-library/common/controls/filter-chip";
import { DiscoverResult } from "~/ui/components/discover/discover-result";

const ALL = "All";
const CATEGORY_LABELS = TRENDING_CATEGORIES.map((c) => c.label);

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const url = new URL(request.url);
  const q = (url.searchParams.get("q") ?? "").trim();
  const cat = url.searchParams.get("cat") ?? ALL;
  const discovery = createDiscoveryService();
  const appService = createAppService();

  const empty = { q, cat, apps: [] as DiscoveredApp[], sections: [] as CategorySection[], importedIds: [] as string[], failed: false };

  if (q) {
    const result = await discovery.search({ query: q });
    if (!result.ok) return json({ ...empty, failed: true });
    const importedIds = await appService.getImportedExternalIds(
      "app_store",
      result.value.map((a) => a.externalId),
    );
    return json({ ...empty, apps: result.value, importedIds });
  }

  const result = await discovery.getTrendingByCategory();
  if (!result.ok) return json({ ...empty, failed: true });
  const allIds = result.value.flatMap((s) => s.apps.map((a) => a.externalId));
  const importedIds = await appService.getImportedExternalIds("app_store", allIds);
  return json({ ...empty, sections: result.value, importedIds });
};

/** Tolerant match — App Store genre names ("Social Networking") vs our labels ("Social"). */
const matchesCat = (category: string | null, cat: string): boolean =>
  cat === ALL || (category ?? "").toLowerCase().includes(cat.toLowerCase());

export default function Discover() {
  const { q, cat, apps, sections, importedIds, failed } = useLoaderData<typeof loader>();
  const navigation = useNavigation();
  const searching = navigation.state === "loading";
  const imported = new Set(importedIds);

  return (
    <div className="min-h-dvh px-10 py-12 lg:px-16">
      <div className="mx-auto w-full max-w-[880px]">
        <Eyebrow>Discover</Eyebrow>
        <h1 className="mt-3 font-serif text-[42px] font-medium leading-[1.05] text-gloss-ink">
          Find your next app.
        </h1>
        <p className="mt-2 font-serif text-[18px] italic text-gloss-quill">
          Search the App Store, then add what's worth a look to your shelf.
        </p>

        <Form method="get" className="mt-7">
          {/* Keep the active category when submitting a new search. */}
          {cat !== ALL ? <input type="hidden" name="cat" value={cat} /> : null}
          <Input
            name="q"
            defaultValue={q}
            placeholder="Search the App Store…"
            icon={<Search className="h-[18px] w-[18px]" strokeWidth={1.8} />}
            containerClassName="max-w-[440px]"
            autoComplete="off"
          />
        </Form>

        <CategoryFilter q={q} active={cat} />

        {failed ? (
          <p className="mt-10 font-serif text-[17px] italic text-gloss-quill">
            Couldn't reach the App Store just now — try again in a moment.
          </p>
        ) : q ? (
          <SearchResults
            q={q}
            apps={apps.filter((a) => matchesCat(a.category, cat))}
            imported={imported}
            searching={searching}
          />
        ) : (
          <TrendingByCategory
            sections={sections.filter((s) => matchesCat(s.category, cat))}
            imported={imported}
          />
        )}
      </div>
    </div>
  );
}

function CategoryFilter({ q, active }: { q: string; active: string }) {
  const href = (label: string) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (label !== ALL) params.set("cat", label);
    const qs = params.toString();
    return qs ? `/discover?${qs}` : "/discover";
  };
  return (
    <div className="mt-6 flex flex-wrap gap-2.5">
      {[ALL, ...CATEGORY_LABELS].map((label) => (
        <FilterChip key={label} asChild active={label === active} tone="ink">
          <Link to={href(label)} preventScrollReset>
            {label}
          </Link>
        </FilterChip>
      ))}
    </div>
  );
}

function SearchResults({
  q,
  apps,
  imported,
  searching,
}: {
  q: string;
  apps: DiscoveredApp[];
  imported: Set<string>;
  searching: boolean;
}) {
  return (
    <>
      <div className="mt-9 flex items-center justify-between">
        <h2 className="font-sans text-[11px] font-semibold uppercase tracking-gloss-caps text-gloss-dust">
          Results for "{q}"
        </h2>
        <span className="font-sans text-[13px] text-gloss-dust-soft">
          {searching ? "Searching…" : `${apps.length} apps`}
        </span>
      </div>
      {apps.length === 0 ? (
        <p className="mt-6 font-serif text-[17px] italic text-gloss-quill">
          Nothing here. Try another name or category.
        </p>
      ) : (
        <div className="mt-4 flex flex-col gap-3">
          {apps.map((app) => (
            <DiscoverResult key={app.externalId} app={app} imported={imported.has(app.externalId)} />
          ))}
        </div>
      )}
    </>
  );
}

function TrendingByCategory({
  sections,
  imported,
}: {
  sections: CategorySection[];
  imported: Set<string>;
}) {
  if (sections.length === 0) {
    return (
      <p className="mt-10 font-serif text-[17px] italic text-gloss-quill">
        Nothing trending here right now.
      </p>
    );
  }
  return (
    <div className="mt-9 flex flex-col gap-10">
      {sections.map((section) => (
        <section key={section.category}>
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="font-serif text-[24px] font-medium text-gloss-ink">
              {section.category}
            </h2>
            <span className="font-sans text-[11px] font-semibold uppercase tracking-gloss-caps text-gloss-dust">
              Trending now
            </span>
          </div>
          <div className="flex flex-col gap-3">
            {section.apps.map((app) => (
              <DiscoverResult key={app.externalId} app={app} imported={imported.has(app.externalId)} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
