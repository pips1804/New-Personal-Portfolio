import { env } from './env';

/** Matches any Vercel deployment URL (production + preview). */
const VERCEL_ORIGIN = /^https:\/\/[\w.-]+\.vercel\.app$/i;

export const isAllowedOrigin = (origin: string): boolean => {
  if (env.FRONTEND_URL.includes(origin)) return true;
  if (VERCEL_ORIGIN.test(origin)) return true;
  return false;
};
