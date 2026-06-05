import { useCallback, useEffect, useState } from 'react';
import { shouldUseMockFallback } from '@/utils/apiConfig';

type CacheEntry<T> = {
  data: T;
  isFallback: boolean;
  at: number;
};

const cache = new Map<string, CacheEntry<unknown>>();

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

/**
 * Tiny SWR-lite: fetch once on mount, expose loading/error state, fall back to
 * provided mock data if the request fails. This keeps the site usable when the
 * backend isn't running, which is essential in early phases of deployment.
 */
export function useRemoteData<T>({
  fetcher,
  fallback,
  cacheKey,
  staleTimeMs = 5 * 60 * 1000,
  skip = false,
  fallbackOnEmpty = false,
}: Options<T>): RemoteDataResult<T> {
  const cached = (cacheKey ? (cache.get(cacheKey) as CacheEntry<T> | undefined) : undefined) ?? null;

  const [data, setData] = useState<T>(cached?.data ?? fallback);
  const [isLoading, setIsLoading] = useState<boolean>(!skip && !cached);
  const [error, setError] = useState<Error | null>(null);
  const [isFallback, setIsFallback] = useState<boolean>(skip || cached?.isFallback === true);

  const useMock = shouldUseMockFallback();

  const run = useCallback(async () => {
    if (skip) {
      setData(fallback);
      setIsFallback(true);
      setIsLoading(false);
      return;
    }
    const entry = cacheKey ? (cache.get(cacheKey) as CacheEntry<T> | undefined) : undefined;
    const isFresh = Boolean(entry && Date.now() - entry.at <= staleTimeMs);
    // If we already have something cached, keep the UI stable and revalidate quietly.
    setIsLoading(!entry && !isFresh);
    setError(null);
    try {
      const result = await fetcher();
      if (fallbackOnEmpty && useMock && isEmpty(result)) {
        setData(fallback);
        setIsFallback(true);
        if (cacheKey) cache.set(cacheKey, { data: fallback, isFallback: true, at: Date.now() });
      } else {
        setData(result);
        setIsFallback(false);
        if (cacheKey) cache.set(cacheKey, { data: result, isFallback: false, at: Date.now() });
      }
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err));
      setError(error);
      if (import.meta.env.PROD) {
        console.warn('[portfolio] API fetch failed:', cacheKey ?? 'unknown', error.message);
      }
      if (!entry) {
        if (useMock) {
          setData(fallback);
          setIsFallback(true);
          if (cacheKey) cache.set(cacheKey, { data: fallback, isFallback: true, at: Date.now() });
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
  }, [fetcher, fallback, skip, fallbackOnEmpty, cacheKey, staleTimeMs, useMock]);

  useEffect(() => {
    void run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { data, isLoading, error, refetch: run, isFallback };
}
