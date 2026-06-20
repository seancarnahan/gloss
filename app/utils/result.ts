/**
 * Shared discriminated-union result for expected/recoverable failures.
 *
 * Use this — not thrown exceptions — when a caller is reasonably expected to
 * handle the failure (e.g. "user_not_found"). Reserve `throw` for genuinely
 * exceptional, unrecoverable conditions (a downed DB, a programming bug).
 *
 * Lives in `utils/` (not `utils/domains/`) because every domain depends on it,
 * and has no `.server` suffix because it is pure and safe on the client too.
 */
type Ok<T> = { ok: true; value: T };
type Err<E> = { ok: false; error: E };

type Result<T, E> = Ok<T> | Err<E>;

const ok = <T>(value: T): Ok<T> => ({ ok: true, value });

const err = <E>(error: E): Err<E> => ({ ok: false, error });

/** Narrowing predicate, handy in callers that don't want a full switch. */
const isOk = <T, E>(result: Result<T, E>): result is Ok<T> => result.ok;

export type { Result, Ok, Err };
export { ok, err, isOk };
