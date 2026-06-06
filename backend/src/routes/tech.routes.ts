import { Router } from 'express';
import * as ctrl from '../controllers/tech.controller';
import { requireAdmin, requireAuth } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { upload } from '../middleware/upload.middleware';
import { techInputSchema, techUpdateSchema } from '../validators/tech.validator';
import { reorderSchema } from '../validators/reorder.validator';

const router = Router();

router.get('/', ctrl.listTechnologies);
router.get('/preview', ctrl.previewTechnologies);

router.patch('/reorder', requireAuth, requireAdmin, validate(reorderSchema), ctrl.reorderTechnologies);

router.post('/', requireAuth, requireAdmin, validate(techInputSchema), ctrl.createTechnology);
router.put('/:id', requireAuth, requireAdmin, validate(techUpdateSchema), ctrl.updateTechnology);
router.post(
  '/:id/icon',
  requireAuth,
  requireAdmin,
  upload.single('file'),
  ctrl.uploadTechIcon
);
router.delete('/:id', requireAuth, requireAdmin, ctrl.deleteTechnology);

export default router;
