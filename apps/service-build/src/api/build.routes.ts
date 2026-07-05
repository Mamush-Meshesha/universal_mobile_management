import { Router } from 'express';
import { triggerBuild } from '../controller/build.controller.js';
import { requireAuth } from '@ump/auth-middleware';

const router = Router();

router.post('/:projectId/trigger', requireAuth, triggerBuild);

export default router;
