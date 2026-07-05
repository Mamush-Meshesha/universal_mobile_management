import { Request, Response } from 'express';
import { logger } from '@ump/logger';
import { registerSchema, loginSchema } from '../utils/validation.js';
import * as authService from '../service/auth.service.js';

export const register = async (req: Request, res: Response) => {
  try {
    const data = registerSchema.parse(req.body);
    const result = await authService.registerUser(data);
    return res.status(201).json({ message: 'User registered successfully', userId: result.user.id });
  } catch (error: any) {
    logger.error({ error }, 'Registration failed');
    return res.status(400).json({ error: error.message || 'Invalid input' });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const data = loginSchema.parse(req.body);
    const token = await authService.loginUser(data);
    return res.status(200).json({ token });
  } catch (error: any) {
    logger.error({ error }, 'Login failed');
    return res.status(401).json({ error: error.message || 'Invalid input' });
  }
};

export const me = async (req: Request, res: Response) => {
  const userId = req.user?.userId;
  if (!userId) return res.status(401).json({ error: 'Unauthorized' });

  const user = await authService.getUserProfile(userId);
  return res.status(200).json({ user, session: req.user });
};
