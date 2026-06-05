import { randomUUID } from 'node:crypto';
import path from 'node:path';
import { getSupabaseAdmin } from '../config/supabase';
import { HttpError } from '../middleware/error.middleware';

export type StorageBucket =
  | 'project-images'
  | 'gallery'
  | 'tech-icons'
  | 'assets';

interface UploadResult {
  url: string;
  path: string;
}

const sanitizeName = (name: string) =>
  name
    .toLowerCase()
    .replace(/\.[^.]+$/, '')
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'file';

export const uploadFile = async (
  bucket: StorageBucket,
  file: Express.Multer.File,
  folder = ''
): Promise<UploadResult> => {
  const supabase = getSupabaseAdmin();
  const ext = path.extname(file.originalname) || '.bin';
  const key = `${folder ? folder.replace(/\/$/, '') + '/' : ''}${sanitizeName(
    file.originalname
  )}-${randomUUID().slice(0, 8)}${ext}`;

  const { error } = await supabase.storage.from(bucket).upload(key, file.buffer, {
    contentType: file.mimetype,
    upsert: false,
    cacheControl: '31536000',
  });
  if (error) throw new HttpError(500, `Upload failed: ${error.message}`);

  const { data } = supabase.storage.from(bucket).getPublicUrl(key);
  return { url: data.publicUrl, path: key };
};

export const deleteFile = async (bucket: StorageBucket, key: string): Promise<void> => {
  const supabase = getSupabaseAdmin();
  const { error } = await supabase.storage.from(bucket).remove([key]);
  if (error) throw new HttpError(500, `Delete failed: ${error.message}`);
};
