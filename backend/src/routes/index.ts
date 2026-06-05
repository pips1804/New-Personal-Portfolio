import { Router } from 'express';
import authRoutes from './auth.routes';
import projectRoutes from './project.routes';
import techRoutes from './tech.routes';
import experienceRoutes from './experience.routes';
import galleryRoutes from './gallery.routes';
import settingsRoutes from './settings.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/projects', projectRoutes);
router.use('/tech', techRoutes);
router.use('/experiences', experienceRoutes);
router.use('/gallery', galleryRoutes);
router.use('/settings', settingsRoutes);

export default router;
