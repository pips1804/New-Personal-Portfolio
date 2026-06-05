/** Resolved API base URL (includes `/api`). */
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000/api';

/** True when production build is still pointing at localhost or env is missing. */
export const isApiMisconfigured = (): boolean =>
  import.meta.env.PROD &&
  (!import.meta.env.VITE_API_BASE_URL ||
    API_BASE_URL.includes('localhost') ||
    API_BASE_URL.includes('127.0.0.1'));

export const shouldUseMockFallback = (): boolean =>
  !import.meta.env.PROD || import.meta.env.VITE_USE_MOCK_FALLBACK === 'true';
