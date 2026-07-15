import pg from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.ts';
import env from './env.js';
// 1. Grab your database URL from the environment
const connectionString = env.DATABASE_URL;
// 2. Initialize a native PostgreSQL connection pool
const pool = new pg.Pool({ connectionString });

// 3. Wrap the pool in the Prisma Adapter
const adapter = new PrismaPg(pool);

// 4. Pass the adapter into the PrismaClient constructor
const prisma = new PrismaClient({ adapter });

export default prisma;