import { Request, Response } from 'express';
import { logger } from '@ump/logger';
import * as projectService from '../service/project.service.js';
import { createProjectSchema, envVarSchema } from '../utils/validation.js';

export const createProject = async (req: Request, res: Response) => {
  try {
    const data = createProjectSchema.parse(req.body);
    const project = await projectService.createProject(data);
    return res.status(201).json({ project });
  } catch (error: any) {
    logger.error({ error }, 'Failed to create project');
    return res.status(400).json({ error: error.message });
  }
};

export const addEnvVar = async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;
    const data = envVarSchema.parse(req.body);
    const envVar = await projectService.addEnvironmentVariable(projectId, data);
    return res.status(201).json({ message: 'Variable added securely', id: envVar.id });
  } catch (error: any) {
    logger.error({ error }, 'Failed to add env var');
    return res.status(400).json({ error: error.message });
  }
};

export const deleteProject = async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;
    await projectService.softDeleteProject(projectId);
    return res.status(200).json({ message: 'Project soft-deleted and event published' });
  } catch (error: any) {
    logger.error({ error }, 'Failed to delete project');
    return res.status(400).json({ error: error.message });
  }
};
