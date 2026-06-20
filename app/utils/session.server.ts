import { createUserService } from "~/utils/domains/user/services/user.service.server";

/**
 * Stub auth. Real Google OAuth (the 00a "Continue with Google" button) isn't
 * wired yet, so the seeded founder stands in as the signed-in user. Swap the
 * body of `getCurrentUserId` for a real session lookup when auth lands; callers
 * already treat a null result as "not signed in".
 */
const CURRENT_USER_EMAIL = "sean@solinfitness.com";

const getCurrentUserId = async (): Promise<string | null> => {
  const user = await createUserService().getByEmail(CURRENT_USER_EMAIL);
  return user?.id ?? null;
};

export { CURRENT_USER_EMAIL, getCurrentUserId };
