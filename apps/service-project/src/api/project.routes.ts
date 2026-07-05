import { Router } from 'express';
import { requireAuth } from '@ump/auth-middleware';
import { createProject, addEnvVar, deleteProject } from '../controller/project.controller.js';

const router = Router();

router.use(requireAuth());

router.post('/', createProject);
router.post('/:projectId/env', addEnvVar);
router.delete('/:projectId', deleteProject);

export default router;
