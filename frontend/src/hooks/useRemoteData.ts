import { useCallback, useEffect, useState } from 'react';
import { shouldUseMockFallback } from '@/utils/apiConfig';
import {
  getCacheEntry,
  REMOTE_DATA_STALE_MS,
  setCacheEntry,
} from '@/lib/remoteDataCache';

interface RemoteDataResult<T> {
  data: T;
  isLoading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
  /** True when the data shown is a local fallback (API was unavailable). */
  isFallback: boolean;
}

interface Options<T> {
  fetcher: () => Promise<T>;
  fallback: T;
  /** Shown while loading in production instead of mock fallback. */
  placeholder?: T;
  /** Cache key to keep data warm between page switches. */
  cacheKey?: string;
  /** How long cache is considered fresh. Defaults to 5 minutes. */
  staleTimeMs?: number;
  /** Skip network call entirely; just return fallback. Useful when API not configured. */
  skip?: boolean;
  /** Treat empty arrays / null from server as fallback. Defaults to false. */
  fallbackOnEmpty?: boolean;
}

const isEmpty = (v: unknown): boolean => {
  if (v == null) return true;
  if (Array.isArray(v) && v.length === 0) return true;
  return false;
};

const resolveInitial = <T>(
  fallback: T,
  placeholder: T | undefined,
  cached: ReturnType<typeof getCacheEntry<T>>,
  useMock: boolean
): T => {
  if (cached) return cached.data;
  if (useMock) return fallback;
  if (placeholder !== undefined) return placeholder;
  if (Array.isArray(fallback)) return [] as T;
  return fallback;
};

/**
 * Tiny SWR-lite: fetch once on mount, expose loading/error state, fall back to
 * provided mock data if the request fails. This keeps the site usable when the
 * backend isn't running, which is essential in early phases of deployment.
 */
export function useRemoteData<T>({
  fetcher,
  fallback,
  placeholder,
  cacheKey,
  staleTimeMs = REMOTE_DATA_STALE_MS,
  skip = false,
  fallbackOnEmpty = false,
}: Options<T>): RemoteDataResult<T> {
  const useMock = shouldUseMockFallback();
  const cached = cacheKey ? getCacheEntry<T>(cacheKey) : undefined;

  const [data, setData] = useState<T>(() =>
    resolveInitial(fallback, placeholder, cached, useMock)
  );
  const [isLoading, setIsLoading] = useState<boolean>(() => !skip && !cached);
  const [error, setError] = useState<Error | null>(null);
  const [isFallback, setIsFallback] = useState<boolean>(
    () => skip || cached?.isFallback === true
  );

  const run = useCallback(async () => {
    if (skip) {
      setData(fallback);
      setIsFallback(true);
      setIsLoading(false);
      return;
    }
    const entry = cacheKey ? getCacheEntry<T>(cacheKey) : undefined;
    const isFresh = Boolean(entry && Date.now() - entry.at <= staleTimeMs);
    setIsLoading(!entry && !isFresh);
    setError(null);
    try {
      const result = await fetcher();
      if (fallbackOnEmpty && useMock && isEmpty(result)) {
        setData(fallback);
        setIsFallback(true);
        if (cacheKey) setCacheEntry(cacheKey, fallback, true);
      } else {
        setData(result);
        setIsFallback(false);
        if (cacheKey) setCacheEntry(cacheKey, result, false);
      }
    } catch (err) {
      const fetchError = err instanceof Error ? err : new Error(String(err));
      setError(fetchError);
      if (import.meta.env.PROD) {
        console.warn('[portfolio] API fetch failed:', cacheKey ?? 'unknown', fetchError.message);
      }
      if (!entry) {
        if (useMock) {
          setData(fallback);
          setIsFallback(true);
          if (cacheKey) setCacheEntry(cacheKey, fallback, true);
        } else if (placeholder !== undefined) {
          setData(placeholder);
          setIsFallback(false);
        } else if (Array.isArray(fallback)) {
          setData([] as T);
          setIsFallback(false);
        } else {
          setData(fallback);
          setIsFallback(true);
        }
      } else {
        setIsFallback(true);
      }
    } finally {
      setIsLoading(false);
    }
  }, [fetcher, fallback, placeholder, skip, fallbackOnEmpty, cacheKey, staleTimeMs, useMock]);

  useEffect(() => {
    void run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { data, isLoading, error, refetch: run, isFallback };
}
