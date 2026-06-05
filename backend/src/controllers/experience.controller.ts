import type { NextFunction, Request, Response } from 'express';
import { getSupabaseAdmin } from '../config/supabase';
import { HttpError } from '../middleware/error.middleware';

const TABLE = 'experiences';

export const listExperiences = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const { data, error } = await getSupabaseAdmin()
      .from(TABLE)
      .select('*')
      .order('start_date', { ascending: false });
    if (error) throw new HttpError(500, error.message);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

export const createExperience = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { data, error } = await getSupabaseAdmin()
      .from(TABLE)
      .insert(req.body)
      .select()
      .single();
    if (error) throw new HttpError(400, error.message);
    res.status(201).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

export const updateExperience = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { data, error } = await getSupabaseAdmin()
      .from(TABLE)
      .update({ ...req.body, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
    if (error) throw new HttpError(400, error.message);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

export const deleteExperience = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { error } = await getSupabaseAdmin().from(TABLE).delete().eq('id', id);
    if (error) throw new HttpError(400, error.message);
    res.json({ success: true, data: { id } });
  } catch (err) {
    next(err);
  }
};
