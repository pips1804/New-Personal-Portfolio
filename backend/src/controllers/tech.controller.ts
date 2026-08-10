import type { NextFunction, Request, Response } from 'express';
import { getSupabaseAdmin } from '../config/supabase';
import { HttpError } from '../middleware/error.middleware';
import { uploadFile } from '../services/storage.service';
import { reorderTable } from '../utils/reorderTable';

const TABLE = 'technologies';

const isUuid = (str?: string) =>
  Boolean(str && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(str));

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
    const body = { ...req.body };
    // Remove non-UUID id so Supabase auto-generates a valid UUID
    if (body.id && !isUuid(body.id)) {
      delete body.id;
    }

    // Default proficiency if missing
    if (body.proficiency === undefined) {
      body.proficiency = 5;
    }

    let { data, error } = await getSupabaseAdmin()
      .from(TABLE)
      .insert(body)
      .select()
      .single();

    // Fallback: If Supabase DB table lacks 'is_featured' column, strip it and retry
    if (error && (error.code === 'PGRST204' || error.message?.includes('is_featured'))) {
      delete body.is_featured;
      const retry = await getSupabaseAdmin()
        .from(TABLE)
        .insert(body)
        .select()
        .single();
      data = retry.data;
      error = retry.error;
    }

    if (error) throw new HttpError(400, error.message);
    res.status(201).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

export const updateTechnology = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    if (!isUuid(id)) {
      // If temporary non-UUID ID, attempt to create instead
      return createTechnology(req, res, next);
    }

    const body = { ...req.body, updated_at: new Date().toISOString() };
    delete body.id;

    let { data, error } = await getSupabaseAdmin()
      .from(TABLE)
      .update(body)
      .eq('id', id)
      .select()
      .single();

    // Fallback: If Supabase DB table lacks 'is_featured' column, strip it and retry
    if (error && (error.code === 'PGRST204' || error.message?.includes('is_featured'))) {
      delete body.is_featured;
      const retry = await getSupabaseAdmin()
        .from(TABLE)
        .update(body)
        .eq('id', id)
        .select()
        .single();
      data = retry.data;
      error = retry.error;
    }

    if (error) throw new HttpError(400, error.message);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

export const deleteTechnology = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    if (!isUuid(id)) {
      return res.json({ success: true, data: { id } });
    }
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
    const validUuids = ids.filter(isUuid);
    if (validUuids.length > 0) {
      await reorderTable(TABLE, validUuids);
    }
    res.json({ success: true, data: { ids } });
  } catch (err) {
    next(err);
  }
};
