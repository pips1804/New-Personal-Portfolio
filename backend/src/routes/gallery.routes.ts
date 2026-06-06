import { Router } from 'express';
import * as ctrl from '../controllers/gallery.controller';
import { requireAdmin, requireAuth } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { upload } from '../middleware/upload.middleware';
import { galleryUpdateSchema } from '../validators/gallery.validator';
import { reorderSchema } from '../validators/reorder.validator';

const router = Router();

router.get('/', ctrl.listGallery);

router.patch('/reorder', requireAuth, requireAdmin, validate(reorderSchema), ctrl.reorderGallery);

router.post(
  '/',
  requireAuth,
  requireAdmin,
  upload.array('images', 20),
  ctrl.uploadGalleryImages
);
router.patch(
  '/:id',
  requireAuth,
  requireAdmin,
  validate(galleryUpdateSchema),
  ctrl.updateGalleryImage
);
router.delete('/:id', requireAuth, requireAdmin, ctrl.deleteGalleryImage);

export default router;
