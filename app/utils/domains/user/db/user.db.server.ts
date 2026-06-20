import { db } from "~/utils/db.server";

/**
 * Data layer for the User domain. This is the ONLY file in the codebase that
 * touches `db.user`. Routes and services never call Prisma directly — they go
 * through this factory's methods.
 */

/** The canonical persisted shape of a user this domain exposes upward. */
type UserRecord = {
  id: string;
  email: string;
  name: string;
  bio: string | null;
  avatarUrl: string | null;
  preferences: string | null;
  createdAt: Date;
};

/** A user plus their review count — for tastemaker suggestions (00c). */
type UserWithReviewCount = {
  id: string;
  name: string;
  bio: string | null;
  avatarUrl: string | null;
  reviewCount: number;
};

type UpdateProfileParams = {
  userId: string;
  name: string | undefined;
  bio: string | undefined;
  avatarUrl: string | undefined;
};

type SuggestTastemakersParams = {
  excludeUserId: string;
  limit: number;
};

type UserDatabase = {
  /** Returns null when no user has this id. */
  findById: (userId: string) => Promise<UserRecord | null>;
  /** Returns null when no user has this email. */
  findByEmail: (email: string) => Promise<UserRecord | null>;
  /**
   * Patches only the provided fields (undefined = leave unchanged).
   * Throws Prisma's P2025 if the user does not exist — callers that expect a
   * missing user should check existence first and model it as a Result.
   */
  updateProfile: (params: UpdateProfileParams) => Promise<UserRecord>;
  /** Overwrites the raw preferences JSON blob (null clears it). */
  updatePreferences: (params: {
    userId: string;
    preferences: string | null;
  }) => Promise<UserRecord>;
  /** Other users (excluding the given one), most reviews first. */
  findSuggestedTastemakers: (
    params: SuggestTastemakersParams,
  ) => Promise<UserWithReviewCount[]>;
};

/** Columns every method selects, so all return values match UserRecord exactly. */
const USER_RECORD_SELECT = {
  id: true,
  email: true,
  name: true,
  bio: true,
  avatarUrl: true,
  preferences: true,
  createdAt: true,
} as const;

const createUserDatabase = (): UserDatabase => {
  const findById = async (userId: string): Promise<UserRecord | null> => {
    return db.user.findUnique({
      where: { id: userId },
      select: USER_RECORD_SELECT,
    });
  };

  const findByEmail = async (email: string): Promise<UserRecord | null> => {
    return db.user.findUnique({
      where: { email },
      select: USER_RECORD_SELECT,
    });
  };

  const updateProfile = async (
    params: UpdateProfileParams,
  ): Promise<UserRecord> => {
    const { userId, name, bio, avatarUrl } = params;

    return db.user.update({
      where: { id: userId },
      // Prisma treats `undefined` as "do not set", so optional patches work
      // without conditional object spreading.
      data: { name, bio, avatarUrl },
      select: USER_RECORD_SELECT,
    });
  };

  const updatePreferences = async (params: {
    userId: string;
    preferences: string | null;
  }): Promise<UserRecord> => {
    return db.user.update({
      where: { id: params.userId },
      data: { preferences: params.preferences },
      select: USER_RECORD_SELECT,
    });
  };

  const findSuggestedTastemakers = async (
    params: SuggestTastemakersParams,
  ): Promise<UserWithReviewCount[]> => {
    const rows = await db.user.findMany({
      where: { id: { not: params.excludeUserId } },
      take: params.limit,
      orderBy: { reviews: { _count: "desc" } },
      select: {
        id: true,
        name: true,
        bio: true,
        avatarUrl: true,
        _count: { select: { reviews: true } },
      },
    });

    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      bio: row.bio,
      avatarUrl: row.avatarUrl,
      reviewCount: row._count.reviews,
    }));
  };

  return {
    findById,
    findByEmail,
    updateProfile,
    updatePreferences,
    findSuggestedTastemakers,
  };
};

export type {
  UserDatabase,
  UserRecord,
  UserWithReviewCount,
  UpdateProfileParams,
};
export { createUserDatabase };
