import { Router } from 'express';
import { authProxy, projectProxy, buildProxy } from '../config/proxy.config.js';

const router = Router();

router.use('/auth', authProxy);
router.use('/projects', projectProxy);
router.use('/builds', buildProxy);

export default router;
