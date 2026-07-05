import { Request, Response } from 'express';
import { prisma } from '../lib/db.js';
import { spawnBuildContainer } from '../service/build.service.js';

export const triggerBuild = async (req: Request, res: Response) => {
  const { projectId } = req.params;
  const repoUrl = req.body.repoUrl || 'https://github.com/placeholder';
  
  try {
    const build = await prisma.build.create({
      data: {
        projectId,
        triggeredByUserId: (req.user as any)?.userId || 'system',
        platform: 'IOS',
      }
    });

    spawnBuildContainer(projectId, repoUrl);

    res.status(202).json({ message: 'Build triggered', buildId: build.id });
  } catch (error) {
    res.status(500).json({ error: 'Failed to trigger build' });
  }
};
