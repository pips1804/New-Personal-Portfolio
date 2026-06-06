export type CacheEntry<T> = {
  data: T;
  isFallback: boolean;
  at: number;
};

const cache = new Map<string, CacheEntry<unknown>>();

export const REMOTE_DATA_STALE_MS = 5 * 60 * 1000;

export const getCacheEntry = <T>(key: string): CacheEntry<T> | undefined =>
  cache.get(key) as CacheEntry<T> | undefined;

export const setCacheEntry = <T>(key: string, data: T, isFallback: boolean): void => {
  cache.set(key, { data, isFallback, at: Date.now() });
};

export const isCacheFresh = (key: string, staleTimeMs = REMOTE_DATA_STALE_MS): boolean => {
  const entry = cache.get(key);
  if (!entry) return false;
  return Date.now() - entry.at <= staleTimeMs;
};

export const hasFreshCacheKeys = (
  keys: readonly string[],
  staleTimeMs = REMOTE_DATA_STALE_MS
): boolean => keys.every((key) => isCacheFresh(key, staleTimeMs));
