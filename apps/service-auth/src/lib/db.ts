import 'dotenv/config';
import { PrismaClient } from '../generated/auth-client/index.js';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const connectionString = process.env.AUTH_DATABASE_URL;
if (!connectionString) throw new Error('AUTH_DATABASE_URL is not set');

const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);
export const prisma = new PrismaClient({ adapter });
