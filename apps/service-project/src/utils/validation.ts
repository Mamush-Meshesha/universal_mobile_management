import { z } from 'zod';

export const createProjectSchema = z.object({
  name: z.string().min(2),
  organizationId: z.string().uuid(),
});

export const envVarSchema = z.object({
  key: z.string().min(1),
  value: z.string(),
  environment: z.enum(['DEV', 'TEST', 'PROD']).default('DEV'),
});
