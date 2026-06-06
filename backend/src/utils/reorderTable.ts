import { getSupabaseAdmin } from '../config/supabase';
import { HttpError } from '../middleware/error.middleware';

/** Set order_index from array position (0-based). */
export const reorderTable = async (table: string, ids: string[]): Promise<void> => {
  const supabase = getSupabaseAdmin();

  const results = await Promise.all(
    ids.map((id, order_index) =>
      supabase.from(table).update({ order_index }).eq('id', id)
    )
  );

  const failed = results.find((r) => r.error);
  if (failed?.error) throw new HttpError(400, failed.error.message);
};
