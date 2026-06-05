import type { NextFunction, Request, Response } from 'express';
import { getSupabaseAdmin, isSupabaseConfigured } from '../config/supabase';
import { HttpError } from './error.middleware';

declare module 'express-serve-static-core' {
  interface Request {
    user?: {
      id: string;
      email?: string;
      role?: string;
    };
  }
}

/**
 * Verifies the Supabase JWT in `Authorization: Bearer <token>` and attaches
 * `req.user`. Rejects with 401 if missing/invalid.
 */
export const requireAuth = async (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  try {
    if (!isSupabaseConfigured()) {
      throw new HttpError(503, 'Supabase is not configured on the server');
    }
    const header = req.headers.authorization;
    if (!header?.startsWith('Bearer ')) {
      throw new HttpError(401, 'Missing or malformed Authorization header');
    }
    const token = header.slice(7);
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase.auth.getUser(token);
    if (error || !data.user) {
      throw new HttpError(401, 'Invalid or expired token');
    }
    req.user = {
      id: data.user.id,
      email: data.user.email,
      role:
        (data.user.app_metadata?.role as string | undefined) ??
        (data.user.user_metadata?.role as string | undefined) ??
        'admin',
    };
    next();
  } catch (err) {
    next(err);
  }
};

/**
 * After requireAuth, ensures the user has 'admin' role.
 */
export const requireAdmin = (req: Request, _res: Response, next: NextFunction) => {
  if (req.user?.role !== 'admin') {
    next(new HttpError(403, 'Admin access required'));
    return;
  }
  next();
};
