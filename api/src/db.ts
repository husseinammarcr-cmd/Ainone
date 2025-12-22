import { PrismaClient } from '@prisma/client';
import { logger } from './utils/logger';

export const prisma = new PrismaClient({
  log: ['error', 'warn'],
});

prisma
  .$connect()
  .then(() => logger.info('Connected to PostgreSQL via Prisma'))
  .catch((error) => {
    logger.error('Failed to connect to PostgreSQL', { error });
  });
