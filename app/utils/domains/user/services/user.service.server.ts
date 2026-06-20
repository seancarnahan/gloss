import type { Result } from "~/utils/result";
import { ok, err } from "~/utils/result";
import { createUserDatabase } from "../db/user.db.server";
import type {
  UserDatabase,
  UserRecord,
  UpdateProfileParams,
} from "../db/user.db.server";
import type { UserPreferences, Tastemaker } from "../types";
import { EMPTY_PREFERENCES } from "../types";

/**
 * User domain service: orchestration + expected-error handling on top of the
 * db layer. Other domains that need user data call THIS (a lightweight
 * pass-through), never the db layer or Prisma.
 *
 * Dependency-injected: pass a fake UserDatabase in tests, default to the real
 * one in production.
 */

/** Distinct domain errors so callers can switch instead of string-matching. */
type GetProfileError = "user_not_found";
type UpdateProfileError = "user_not_found" | "no_changes_provided";
type SaveTasteError = "user_not_found";

type UpdateProfileInput = {
  userId: string;
  name?: string;
  bio?: string;
  avatarUrl?: string;
};

type UserService = {
  getProfile: (userId: string) => Promise<Result<UserRecord, GetProfileError>>;
  getByEmail: (email: string) => Promise<UserRecord | null>;
  updateProfile: (
    input: UpdateProfileInput,
  ) => Promise<Result<UserRecord, UpdateProfileError>>;
  /** Reads + parses the user's taste preferences (defaults to empty). */
  getPreferences: (
    userId: string,
  ) => Promise<Result<UserPreferences, GetProfileError>>;
  /** Persists the selected taste categories (00b). */
  saveTaste: (input: {
    userId: string;
    categories: string[];
  }) => Promise<Result<UserPreferences, SaveTasteError>>;
  /** Suggested people to follow (00c) as view models. */
  getSuggestedTastemakers: (
    excludeUserId: string,
    limit: number,
  ) => Promise<Tastemaker[]>;
};

const createUserService = (
  userDb: UserDatabase = createUserDatabase(),
): UserService => {
  /**
   * Private helper closure: normalizes route-facing optional input into the db
   * layer's explicit-undefined param shape, and reports whether any field was
   * supplied. (Pure, lives in the factory, not exported.)
   */
  const toUpdateParams = (
    input: UpdateProfileInput,
  ): { params: UpdateProfileParams; hasChanges: boolean } => {
    const params: UpdateProfileParams = {
      userId: input.userId,
      name: input.name,
      bio: input.bio,
      avatarUrl: input.avatarUrl,
    };
    const hasChanges =
      input.name !== undefined ||
      input.bio !== undefined ||
      input.avatarUrl !== undefined;

    return { params, hasChanges };
  };

  /** Tolerant parse of the raw preferences blob into a typed shape. */
  const parsePreferences = (raw: string | null): UserPreferences => {
    if (!raw) return EMPTY_PREFERENCES;
    try {
      const parsed = JSON.parse(raw) as Partial<UserPreferences>;
      return { categories: parsed.categories ?? [] };
    } catch {
      return EMPTY_PREFERENCES;
    }
  };

  const getProfile = async (
    userId: string,
  ): Promise<Result<UserRecord, GetProfileError>> => {
    const user = await userDb.findById(userId);
    if (!user) return err("user_not_found");
    return ok(user);
  };

  const getByEmail = (email: string): Promise<UserRecord | null> =>
    userDb.findByEmail(email);

  const updateProfile = async (
    input: UpdateProfileInput,
  ): Promise<Result<UserRecord, UpdateProfileError>> => {
    const { params, hasChanges } = toUpdateParams(input);
    if (!hasChanges) return err("no_changes_provided");

    const existing = await userDb.findById(input.userId);
    if (!existing) return err("user_not_found");

    const updated = await userDb.updateProfile(params);
    return ok(updated);
  };

  const getPreferences = async (
    userId: string,
  ): Promise<Result<UserPreferences, GetProfileError>> => {
    const user = await userDb.findById(userId);
    if (!user) return err("user_not_found");
    return ok(parsePreferences(user.preferences));
  };

  const saveTaste = async (input: {
    userId: string;
    categories: string[];
  }): Promise<Result<UserPreferences, SaveTasteError>> => {
    const existing = await userDb.findById(input.userId);
    if (!existing) return err("user_not_found");

    const next: UserPreferences = {
      ...parsePreferences(existing.preferences),
      categories: input.categories,
    };
    await userDb.updatePreferences({
      userId: input.userId,
      preferences: JSON.stringify(next),
    });
    return ok(next);
  };

  const getSuggestedTastemakers = async (
    excludeUserId: string,
    limit: number,
  ): Promise<Tastemaker[]> => {
    const rows = await userDb.findSuggestedTastemakers({
      excludeUserId,
      limit,
    });
    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      headline: row.bio ?? "On Gloss",
      reviewCount: row.reviewCount,
    }));
  };

  return {
    getProfile,
    getByEmail,
    updateProfile,
    getPreferences,
    saveTaste,
    getSuggestedTastemakers,
  };
};

export type { UserService };
export { createUserService };
