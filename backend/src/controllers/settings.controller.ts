import type { NextFunction, Request, Response } from 'express';
import { getSupabaseAdmin } from '../config/supabase';
import { HttpError } from '../middleware/error.middleware';
import { uploadFile } from '../services/storage.service';
import { sendContactMessage } from '../services/email.service';

const TABLE = 'site_settings';

export const getSettings = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const { data, error } = await getSupabaseAdmin()
      .from(TABLE)
      .select('*')
      .order('updated_at', { ascending: false })
      .limit(1)
      .maybeSingle();
    if (error) throw new HttpError(500, error.message);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

export const updateSettings = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const supabase = getSupabaseAdmin();
    // Singleton row pattern — find the latest, update or insert.
    const { data: existing } = await supabase
      .from(TABLE)
      .select('id')
      .order('updated_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    const payload = { ...req.body, updated_at: new Date().toISOString() };

    if (existing?.id) {
      const { data, error } = await supabase
        .from(TABLE)
        .update(payload)
        .eq('id', existing.id)
        .select()
        .single();
      if (error) throw new HttpError(400, error.message);
      res.json({ success: true, data });
      return;
    }

    const { data, error } = await supabase.from(TABLE).insert(payload).select().single();
    if (error) throw new HttpError(400, error.message);
    res.status(201).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

export const uploadResume = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const file = req.file as Express.Multer.File | undefined;
    if (!file) throw new HttpError(400, 'No file uploaded');
    const { url } = await uploadFile('assets', file, 'resume');

    const supabase = getSupabaseAdmin();
    const { data: existing } = await supabase
      .from(TABLE)
      .select('id')
      .limit(1)
      .maybeSingle();

    if (existing?.id) {
      await supabase
        .from(TABLE)
        .update({ resume_url: url, updated_at: new Date().toISOString() })
        .eq('id', existing.id);
    }
    res.json({ success: true, data: { url } });
  } catch (err) {
    next(err);
  }
};

export const uploadAvatar = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const file = req.file as Express.Multer.File | undefined;
    if (!file) throw new HttpError(400, 'No file uploaded');
    const { url } = await uploadFile('assets', file, 'avatar');

    const supabase = getSupabaseAdmin();
    const { data: existing } = await supabase
      .from(TABLE)
      .select('id')
      .limit(1)
      .maybeSingle();

    if (existing?.id) {
      await supabase
        .from(TABLE)
        .update({ profile_image: url, updated_at: new Date().toISOString() })
        .eq('id', existing.id);
    }
    res.json({ success: true, data: { url } });
  } catch (err) {
    next(err);
  }
};

export const submitContact = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await sendContactMessage(req.body);
    res.json({ success: true, data: { delivered: true } });
  } catch (err) {
    next(err);
  }
};
