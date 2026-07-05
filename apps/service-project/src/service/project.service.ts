import { prisma } from '../lib/db.js';
import { producer } from '../lib/kafka.js';
import { encrypt } from '../utils/crypto.js';

export const createProject = async (data: { name: string; organizationId: string; repoUrl?: string }) => {
  return prisma.project.create({
    data: {
      name: data.name,
      organizationId: data.organizationId,
      repoUrl: data.repoUrl || 'https://github.com/placeholder/repo',
    },
  });
};

export const addEnvironmentVariable = async (projectId: string, data: { key: string; value: string }) => {
  const encrypted = encrypt(data.value);
  
  return prisma.environmentVariable.create({
    data: {
      projectId,
      key: data.key,
      encryptedValue: `${encrypted.iv}:${encrypted.authTag}:${encrypted.content}`,
    },
  });
};

export const softDeleteProject = async (projectId: string) => {
  const project = await prisma.project.update({
    where: { id: projectId },
    data: {
      deletedAt: new Date(),
    },
  });

  await producer.send({
    topic: 'project.deleted',
    messages: [
      { key: projectId, value: JSON.stringify({ projectId, timestamp: new Date() }) },
    ],
  });

  return project;
};
