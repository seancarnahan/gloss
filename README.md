# Gloss

A reading log for the apps you use — Goodreads for product taste. This is the
web app, scaffolded to mirror the Solin app's conventions.

## Stack

- **Remix 2** (Vite) + **remix-flat-routes** — same routing strategy as Jarvis
- **Tailwind** with the Gloss "Bookish" design system (`gloss-*` tokens)
- **Prisma** + **SQLite** for local dev (no DB server, no deploy yet)
- `cn()` (clsx + tailwind-merge) + **class-variance-authority** for primitives

## Run it

```bash
yarn install
yarn db:push        # create the SQLite db from the schema
yarn db:seed        # sample apps, briefs, a review
yarn dev            # http://localhost:3000  → /component-library
```

## Layout

```
app/
  routes/                       # remix-flat-routes
    _index.tsx                  # → /component-library
    _app+/                      # app shell group (dark leather sidebar)
      _layout.tsx               # Sidebar + <Outlet>
      component-library.tsx     # catalog index rail + <Outlet>
      component-library._index.tsx          # → first component
      component-library.$componentId.tsx    # the viewer
  ui/
    components/                 # primitives (Button, Chip, StarRating, …)
      app-shell/                # the left rail
      component-library/        # the in-app Storybook (registry + stories/)
    constants/                  # design tokens, nav config
    helpers/                    # cn()
  models/                       # data layer (Prisma queries)
  utils/db.server.ts            # Prisma client singleton
prisma/schema.prisma            # User · App · Brief · ShelfItem · Review
```

## Component library

An in-app, Storybook-style catalog (no external Storybook), matching the Jarvis
pattern: each component is a `ComponentEntry` with `stories[]`, grouped in
`registry.ts`, rendered by `component-library-viewer`. Add a component by adding
an entry to a `*.stories.tsx` file under `ui/components/component-library/stories/`.
