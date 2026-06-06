import type { NextFunction, Request, Response } from 'express';
import { getSupabaseAdmin } from '../config/supabase';
import { HttpError } from '../middleware/error.middleware';
import { uploadFile } from '../services/storage.service';
import { reorderTable } from '../utils/reorderTable';

const TABLE = 'projects';

export const listProjects = async (_req: Request, res: Response, next: NextFunction) => {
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

export const listFeatured = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const { data, error } = await getSupabaseAdmin()
      .from(TABLE)
      .select('*')
      .eq('is_featured', true)
      .order('order_index', { ascending: true });
    if (error) throw new HttpError(500, error.message);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

export const getProjectBySlug = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { slug } = req.params;
    const { data, error } = await getSupabaseAdmin()
      .from(TABLE)
      .select('*')
      .eq('slug', slug)
      .maybeSingle();
    if (error) throw new HttpError(500, error.message);
    if (!data) throw new HttpError(404, 'Project not found');
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

export const createProject = async (req: Request, res: Response, next: NextFunction) => {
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

export const updateProject = async (req: Request, res: Response, next: NextFunction) => {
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

export const deleteProject = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { error } = await getSupabaseAdmin().from(TABLE).delete().eq('id', id);
    if (error) throw new HttpError(400, error.message);
    res.json({ success: true, data: { id } });
  } catch (err) {
    next(err);
  }
};

export const toggleFeatured = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const supabase = getSupabaseAdmin();
    const { data: current, error: readErr } = await supabase
      .from(TABLE)
      .select('is_featured')
      .eq('id', id)
      .single();
    if (readErr) throw new HttpError(404, 'Project not found');

    const { data, error } = await supabase
      .from(TABLE)
      .update({ is_featured: !current.is_featured, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
    if (error) throw new HttpError(400, error.message);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

export const uploadProjectCover = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = String(req.params.id);
    const file = req.file as Express.Multer.File | undefined;
    if (!file) throw new HttpError(400, 'No file uploaded');

    const { url } = await uploadFile('project-images', file, `${id}/cover`);
    const { data, error } = await getSupabaseAdmin()
      .from(TABLE)
      .update({ cover_image: url, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
    if (error) throw new HttpError(400, error.message);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

export const uploadProjectImages = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = String(req.params.id);
    const files = (req.files as Express.Multer.File[] | undefined) ?? [];
    if (files.length === 0) throw new HttpError(400, 'No files uploaded');

    const uploads = await Promise.all(
      files.map((f) => uploadFile('project-images', f, id))
    );
    const urls = uploads.map((u) => u.url);

    const supabase = getSupabaseAdmin();
    const { data: existing, error: readErr } = await supabase
      .from(TABLE)
      .select('images')
      .eq('id', id)
      .single();
    if (readErr) throw new HttpError(404, 'Project not found');

    const merged = [...((existing.images as string[]) ?? []), ...urls];
    const { data, error } = await supabase
      .from(TABLE)
      .update({ images: merged, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
    if (error) throw new HttpError(400, error.message);

    res.status(201).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

export const reorderProjects = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { ids } = req.body as { ids: string[] };
    await reorderTable(TABLE, ids);
    res.json({ success: true, data: { ids } });
  } catch (err) {
    next(err);
  }
};
