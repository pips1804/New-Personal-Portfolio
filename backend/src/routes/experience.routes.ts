import { Router } from 'express';
import * as ctrl from '../controllers/experience.controller';
import { requireAdmin, requireAuth } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import {
  experienceInputSchema,
  experienceUpdateSchema,
} from '../validators/experience.validator';
import { reorderSchema } from '../validators/reorder.validator';

const router = Router();

router.get('/', ctrl.listExperiences);

router.patch('/reorder', requireAuth, requireAdmin, validate(reorderSchema), ctrl.reorderExperiences);

router.post('/', requireAuth, requireAdmin, validate(experienceInputSchema), ctrl.createExperience);
router.put('/:id', requireAuth, requireAdmin, validate(experienceUpdateSchema), ctrl.updateExperience);
router.delete('/:id', requireAuth, requireAdmin, ctrl.deleteExperience);

export default router;
