import { Router } from 'express';
import * as ctrl from '../controllers/settings.controller';
import { requireAdmin, requireAuth } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { upload } from '../middleware/upload.middleware';
import {
  settingsInputSchema,
  contactMessageSchema,
} from '../validators/settings.validator';

const router = Router();

router.get('/', ctrl.getSettings);
router.put(
  '/',
  requireAuth,
  requireAdmin,
  validate(settingsInputSchema),
  ctrl.updateSettings
);
router.post(
  '/resume',
  requireAuth,
  requireAdmin,
  upload.single('file'),
  ctrl.uploadResume
);
router.post(
  '/avatar',
  requireAuth,
  requireAdmin,
  upload.single('file'),
  ctrl.uploadAvatar
);
router.post('/contact', validate(contactMessageSchema), ctrl.submitContact);

export default router;
