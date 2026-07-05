import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../lib/db.js';

export const registerUser = async (data: any) => {
  const existingUser = await prisma.user.findUnique({ where: { email: data.email } });
  if (existingUser) {
    throw new Error('Email already exists');
  }

  const hashedPassword = await bcrypt.hash(data.password, 10);

  return prisma.$transaction(async (tx: any) => {
    const user = await tx.user.create({
      data: { email: data.email, passwordHash: hashedPassword },
    });

    const org = await tx.organization.create({
      data: { name: data.organizationName },
    });

    let role = await tx.role.findUnique({ where: { name: 'ADMIN' } });
    if (!role) {
      role = await tx.role.create({ data: { name: 'ADMIN', permissions: ['*'] } });
    }

    await tx.userOrganization.create({
      data: {
        userId: user.id,
        organizationId: org.id,
        roleId: role.id,
      },
    });

    return { user, org };
  });
};

export const loginUser = async (data: any) => {
  const user = await prisma.user.findUnique({
    where: { email: data.email },
    include: { organizations: { include: { role: true, organization: true } } },
  });

  if (!user || !user.passwordHash) {
    throw new Error('Invalid credentials');
  }

  const isValid = await bcrypt.compare(data.password, user.passwordHash);
  if (!isValid) {
    throw new Error('Invalid credentials');
  }

  const activeOrg = user.organizations[0];
  const roleName = activeOrg ? activeOrg.role.name : 'USER';
  const orgId = activeOrg ? activeOrg.organizationId : 'NONE';

  const secret = process.env.JWT_SECRET || 'development-secret';
  const token = jwt.sign(
    { userId: user.id, organizationId: orgId, role: roleName },
    secret,
    { expiresIn: '24h' }
  );

  return token;
};

export const getUserProfile = async (userId: string) => {
  return prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, email: true, status: true },
  });
};
