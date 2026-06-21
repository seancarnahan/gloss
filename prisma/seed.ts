import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

// Categories align with the onboarding taste taxonomy (domains/user/constants.ts)
// so the "first weekly" (00d) can tune apps to a user's selected categories.
const APPS = [
  {
    slug: "sunlit",
    name: "Sunlit — daily planner",
    maker: "Lumen Labs",
    category: "Productivity",
    pricing: "free, in-app purchases",
    coverFrom: "#5B8DEF",
    coverTo: "#3A5FCD",
    trendRank: 1,
    brief: {
      hook: "Sunlit's whole bet is the first morning. Watch how it earns your first plan before asking for anything.",
      point1: "Time to value — how many taps until something useful happened?",
      point2: "The ask — when does it want notifications, signup, or payment?",
      point3: "One to steal — the single interaction you'd put in your own product.",
    },
  },
  {
    slug: "loom",
    name: "Loom — async video",
    maker: "Loom Inc",
    category: "Productivity",
    pricing: "freemium",
    coverFrom: "#7E6CE0",
    coverTo: "#5B49C4",
    trendRank: 2,
    brief: {
      hook: "The whole pitch is one-take confidence. Watch what it does to your first-take nerves.",
      point1: "Time to value — how fast to a shareable recording?",
      point2: "The ask — when does it push the paid plan?",
      point3: "One to steal — the confidence cue before you hit record.",
    },
  },
  {
    slug: "arc",
    name: "Arc — browser",
    maker: "The Browser Co",
    category: "Dev tools",
    pricing: "free",
    coverFrom: "#3A2A1A",
    coverTo: "#5A4A38",
    trendRank: 3,
    brief: {
      hook: "Arc hides the address bar and dares you not to miss it.",
      point1: "Time to value — how soon does the new model click?",
      point2: "The ask — what does it ask you to learn up front?",
      point3: "One to steal — how it makes chrome disappear.",
    },
  },
  {
    slug: "oura",
    name: "Oura — sleep ring",
    maker: "Oura",
    category: "Health",
    pricing: "hardware + subscription",
    coverFrom: "#4F7CC4",
    coverTo: "#33599E",
    trendRank: 4,
    brief: {
      hook: "Sleep tracking told as a single morning story instead of a wall of charts.",
      point1: "Time to value — does the morning readiness land?",
      point2: "The ask — how early does it surface the subscription?",
      point3: "One to steal — one score replacing a dashboard.",
    },
  },
  {
    slug: "raycast",
    name: "Raycast — launcher",
    maker: "Raycast",
    category: "Dev tools",
    pricing: "free, pro plan",
    coverFrom: "#E0563F",
    coverTo: "#B83A28",
    trendRank: 5,
    brief: {
      hook: "A launcher that wants to be your whole command surface. Watch how far it pulls you off the mouse.",
      point1: "Time to value — how fast does the first command pay off?",
      point2: "The ask — when does it surface Pro / Team?",
      point3: "One to steal — the way extensions feel native, not bolted on.",
    },
  },
  {
    slug: "linear",
    name: "Linear — issue tracking",
    maker: "Linear",
    category: "Productivity",
    pricing: "freemium",
    coverFrom: "#5E6AD2",
    coverTo: "#3D47A6",
    trendRank: 6,
    brief: {
      hook: "Speed as a feature. Watch how keyboard-first it dares you to go.",
      point1: "Time to value — first issue filed in how many keystrokes?",
      point2: "The ask — when does it want the whole team?",
      point3: "One to steal — the opinionated defaults that skip setup.",
    },
  },
  {
    slug: "cosmos",
    name: "Cosmos — design library",
    maker: "Cosmos",
    category: "Design",
    pricing: "free",
    coverFrom: "#C77DBB",
    coverTo: "#8E4F86",
    trendRank: 7,
    brief: {
      hook: "A visual library that bets you'll save before you search. Watch what it rewards.",
      point1: "Time to value — how quickly do you find something worth keeping?",
      point2: "The ask — when does it nudge an account?",
      point3: "One to steal — the save interaction that feels effortless.",
    },
  },
];

// Mock "other users" — the people suggested on the Follow step (00c) and the
// reviewers that make the rest of the app feel populated. `bio` doubles as the
// short role line shown on the tastemaker card.
const TASTEMAKERS = [
  { email: "mathew@gloss.test", name: "Mathew Olsen", bio: "Design lead", reviewCount: 5 },
  { email: "priya@gloss.test", name: "Priya Nair", bio: "PM at a fintech", reviewCount: 3 },
  { email: "devin@gloss.test", name: "Devin Park", bio: "Indie dev", reviewCount: 4 },
  { email: "ava@gloss.test", name: "Ava Chen", bio: "Design engineer", reviewCount: 2 },
  { email: "marcus@gloss.test", name: "Marcus Bell", bio: "Solo founder", reviewCount: 2 },
];

const REVIEW_TEMPLATES = [
  { rating: 9, title: "Earns the habit before the ask", body: "Drops you into value first; the paywall waits until it's earned the right." },
  { rating: 8, title: "Quietly opinionated", body: "The defaults do the deciding — less setup, more doing." },
  { rating: 7, title: "Strong first run, slow second week", body: "The onboarding sings; retention is where the real test is." },
  { rating: 8, title: "One interaction worth stealing", body: "There's a single moment here I'd put in my own product." },
  { rating: 6, title: "Promising, asks too early", body: "Good bones, but it reaches for signup before the value lands." },
];

// Best-effort: resolve a real App Store icon for a seed app by name. Falls back
// to null (the gradient cover) on any miss, so seeding never depends on network.
async function fetchIcon(
  term: string,
): Promise<{ iconUrl: string; sourceUrl: string | null } | null> {
  try {
    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(
      term,
    )}&entity=software&country=us&limit=1`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = (await res.json()) as {
      results: { artworkUrl512?: string; artworkUrl100?: string; trackViewUrl?: string }[];
    };
    const r = data.results[0];
    const iconUrl = r?.artworkUrl512 ?? r?.artworkUrl100;
    if (!iconUrl) return null;
    return { iconUrl, sourceUrl: r.trackViewUrl ?? null };
  } catch {
    return null;
  }
}

async function main() {
  const sean = await db.user.upsert({
    where: { email: "sean@solinfitness.com" },
    update: {},
    create: {
      email: "sean@solinfitness.com",
      name: "Sean Carnahan",
      bio: "Building product taste, one app at a time. Founder at Solin.",
    },
  });

  for (const app of APPS) {
    const { brief, ...appData } = app;
    // Real icon from the App Store (term = the brand before the em-dash).
    const icon = await fetchIcon(app.name.split(" — ")[0].trim());
    const withIcon = {
      ...appData,
      iconUrl: icon?.iconUrl ?? null,
      sourceUrl: icon?.sourceUrl ?? null,
      source: icon ? "app_store" : null,
    };
    const created = await db.app.upsert({
      where: { slug: app.slug },
      update: withIcon,
      create: withIcon,
    });
    await db.brief.upsert({
      where: { appId: created.id },
      update: brief,
      create: { ...brief, appId: created.id },
    });
  }

  const allApps = await db.app.findMany({ orderBy: { trendRank: "asc" } });

  // Tastemakers + a few reviews each (idempotent: only seed reviews when the
  // user has none, so re-running doesn't inflate counts).
  for (const maker of TASTEMAKERS) {
    const user = await db.user.upsert({
      where: { email: maker.email },
      update: { name: maker.name, bio: maker.bio },
      create: { email: maker.email, name: maker.name, bio: maker.bio },
    });

    const existing = await db.review.count({ where: { userId: user.id } });
    if (existing === 0) {
      for (let i = 0; i < maker.reviewCount; i++) {
        const app = allApps[i % allApps.length];
        const tpl = REVIEW_TEMPLATES[i % REVIEW_TEMPLATES.length];
        if (!app) continue;
        await db.review.create({
          data: {
            userId: user.id,
            appId: app.id,
            rating: tpl.rating,
            title: tpl.title,
            body: tpl.body,
            tags: "onboarding,first-run",
          },
        });
      }
    }
  }

  const sunlit = await db.app.findUniqueOrThrow({ where: { slug: "sunlit" } });
  const seanReviews = await db.review.count({ where: { userId: sean.id } });
  if (seanReviews === 0) {
    await db.review.create({
      data: {
        userId: sean.id,
        appId: sunlit.id,
        rating: 9, // 4.5 stars (stored x2)
        title: "The 7am ritual that earns its keep",
        body: "The morning greeting drops you into a half-built plan instead of a blank screen — the paywall waits until day three, after the habit.",
        tags: "onboarding,paywall-timing",
      },
    });
  }

  console.log(
    `Seeded ${APPS.length} apps + ${TASTEMAKERS.length + 1} users + reviews.`,
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
