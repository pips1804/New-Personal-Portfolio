export const PUBLIC_CONTENT_CACHE_KEYS = [
  'settings:get',
  'projects:list',
  'projects:featured',
  'tech:list',
  'experiences:list',
  'gallery:list',
] as const;

export type PublicContentCacheKey = (typeof PUBLIC_CONTENT_CACHE_KEYS)[number];
