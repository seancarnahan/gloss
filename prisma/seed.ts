import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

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
    category: "Communication",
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
    category: "Tools",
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
];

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
    const created = await db.app.upsert({
      where: { slug: app.slug },
      update: appData,
      create: appData,
    });
    await db.brief.upsert({
      where: { appId: created.id },
      update: brief,
      create: { ...brief, appId: created.id },
    });
  }

  const sunlit = await db.app.findUniqueOrThrow({ where: { slug: "sunlit" } });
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

  console.log(`Seeded ${APPS.length} apps + 1 user + 1 review.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
