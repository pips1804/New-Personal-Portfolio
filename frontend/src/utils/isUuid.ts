const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/** True when id looks like a Supabase/Postgres UUID (not mock ids like "p1"). */
export const isUuid = (id: string): boolean => UUID_RE.test(id);
