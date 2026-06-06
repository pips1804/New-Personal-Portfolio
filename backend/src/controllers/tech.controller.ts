import type { NextFunction, Request, Response } from 'express';
import { getSupabaseAdmin } from '../config/supabase';
import { HttpError } from '../middleware/error.middleware';
import { uploadFile } from '../services/storage.service';
import { reorderTable } from '../utils/reorderTable';

const TABLE = 'technologies';

export const listTechnologies = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const { data, error } = await getSupabaseAdmin()
      .from(TABLE)
      .select('*')
      .order('order_index', { ascending: true });
    if (error) throw new HttpError(500, error.message);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

export const previewTechnologies = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const { data, error } = await getSupabaseAdmin()
      .from(TABLE)
      .select('*')
      .order('order_index', { ascending: true })
      .limit(12);
    if (error) throw new HttpError(500, error.message);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

export const createTechnology = async (req: Request, res: Response, next: NextFunction) => {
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

export const updateTechnology = async (req: Request, res: Response, next: NextFunction) => {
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

export const deleteTechnology = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { error } = await getSupabaseAdmin().from(TABLE).delete().eq('id', id);
    if (error) throw new HttpError(400, error.message);
    res.json({ success: true, data: { id } });
  } catch (err) {
    next(err);
  }
};

export const uploadTechIcon = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = String(req.params.id);
    const file = req.file as Express.Multer.File | undefined;
    if (!file) throw new HttpError(400, 'No file uploaded');

    const { url } = await uploadFile('tech-icons', file, id);
    const { data, error } = await getSupabaseAdmin()
      .from(TABLE)
      .update({ icon_url: url, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
    if (error) throw new HttpError(400, error.message);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

export const reorderTechnologies = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { ids } = req.body as { ids: string[] };
    await reorderTable(TABLE, ids);
    res.json({ success: true, data: { ids } });
  } catch (err) {
    next(err);
  }
};
