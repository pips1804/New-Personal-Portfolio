import type { NextFunction, Request, Response } from 'express';
import { getSupabaseAdmin } from '../config/supabase';
import { HttpError } from '../middleware/error.middleware';
import { deleteFile, uploadFile } from '../services/storage.service';
import { reorderTable } from '../utils/reorderTable';

const TABLE = 'gallery_images';

export const listGallery = async (_req: Request, res: Response, next: NextFunction) => {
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

export const uploadGalleryImages = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const files = (req.files as Express.Multer.File[] | undefined) ?? [];
    if (files.length === 0) throw new HttpError(400, 'No files uploaded');

    const supabase = getSupabaseAdmin();
    const { count } = await supabase
      .from(TABLE)
      .select('*', { count: 'exact', head: true });
    let nextIndex = count ?? 0;

    const rows = await Promise.all(
      files.map(async (file) => {
        const { url, path } = await uploadFile('gallery', file);
        const order_index = nextIndex++;
        return {
          title: file.originalname.replace(/\.[^.]+$/, ''),
          alt_text: file.originalname,
          image_url: url,
          storage_path: path,
          order_index,
        };
      })
    );

    const { data, error } = await supabase.from(TABLE).insert(rows).select();
    if (error) throw new HttpError(400, error.message);

    res.status(201).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

export const updateGalleryImage = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = String(req.params.id);
    const { data, error } = await getSupabaseAdmin()
      .from(TABLE)
      .update(req.body)
      .eq('id', id)
      .select()
      .single();
    if (error) throw new HttpError(400, error.message);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

export const deleteGalleryImage = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const supabase = getSupabaseAdmin();
    const { data: row, error: readErr } = await supabase
      .from(TABLE)
      .select('storage_path')
      .eq('id', id)
      .single();
    if (readErr) throw new HttpError(404, 'Image not found');

    if (row.storage_path) await deleteFile('gallery', row.storage_path);

    const { error } = await supabase.from(TABLE).delete().eq('id', id);
    if (error) throw new HttpError(400, error.message);

    res.json({ success: true, data: { id } });
  } catch (err) {
    next(err);
  }
};

export const reorderGallery = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { ids } = req.body as { ids: string[] };
    await reorderTable(TABLE, ids);
    res.json({ success: true, data: { ids } });
  } catch (err) {
    next(err);
  }
};
