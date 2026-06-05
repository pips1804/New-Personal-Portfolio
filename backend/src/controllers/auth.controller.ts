import type { Request, Response, NextFunction } from 'express';

export const getMe = (req: Request, res: Response, next: NextFunction) => {
  try {
    res.json({ success: true, data: { user: req.user ?? null } });
  } catch (err) {
    next(err);
  }
};
