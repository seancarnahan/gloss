import { PrismaClient } from "@prisma/client";

/**
 * Prisma client singleton. In dev we stash it on `globalThis` so HMR doesn't
 * open a new connection on every reload. (Mirrors solin's db.server pattern,
 * minus the Accelerate/read-replica layers we don't need locally.)
 */
declare global {
  // eslint-disable-next-line no-var
  var __db__: PrismaClient | undefined;
}

let db: PrismaClient;

if (process.env.NODE_ENV === "production") {
  db = new PrismaClient();
} else {
  if (!global.__db__) {
    global.__db__ = new PrismaClient();
  }
  db = global.__db__;
}

export { db };
