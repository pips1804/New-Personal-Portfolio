import { Router } from 'express';
import * as ctrl from '../controllers/project.controller';
import { requireAdmin, requireAuth } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { upload } from '../middleware/upload.middleware';
import {
  projectInputSchema,
  projectUpdateSchema,
} from '../validators/project.validator';
import { reorderSchema } from '../validators/reorder.validator';

const router = Router();

router.get('/', ctrl.listProjects);
router.get('/featured', ctrl.listFeatured);

router.patch('/reorder', requireAuth, requireAdmin, validate(reorderSchema), ctrl.reorderProjects);

router.get('/:slug', ctrl.getProjectBySlug);

router.post('/', requireAuth, requireAdmin, validate(projectInputSchema), ctrl.createProject);
router.put('/:id', requireAuth, requireAdmin, validate(projectUpdateSchema), ctrl.updateProject);
router.delete('/:id', requireAuth, requireAdmin, ctrl.deleteProject);
router.patch('/:id/feature', requireAuth, requireAdmin, ctrl.toggleFeatured);
router.post(
  '/:id/cover',
  requireAuth,
  requireAdmin,
  upload.single('file'),
  ctrl.uploadProjectCover
);
router.post(
  '/:id/images',
  requireAuth,
  requireAdmin,
  upload.array('images', 10),
  ctrl.uploadProjectImages
);

export default router;
