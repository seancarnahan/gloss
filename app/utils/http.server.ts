/**
 * Tiny JSON fetch helper for outbound calls to external services.
 * Lives in `utils/` (shared) so every domain's providers reuse one timeout +
 * error convention instead of re-implementing fetch. Throws on timeout or a
 * non-2xx response; callers (services) wrap the throw into a Result.
 */
type FetchJsonOptions = {
  timeoutMs?: number;
};

async function fetchJson<T>(
  url: string,
  options: FetchJsonOptions = {},
): Promise<T> {
  const { timeoutMs = 8000 } = options;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
    });
    if (!res.ok) {
      throw new Error(`GET ${url} failed with ${res.status}`);
    }
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

export type { FetchJsonOptions };
export { fetchJson };
