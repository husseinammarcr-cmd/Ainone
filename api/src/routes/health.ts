import { Router } from 'express';
import { prisma } from '../db';
import { redisClient } from '../clients/redis';
import { ApiError } from '../middlewares/errorHandler';
import { logger } from '../utils/logger';

const router = Router();

router.get('/health', async (_req, res, next) => {
  const timestamp = new Date().toISOString();
  let dbStatus: 'ok' | 'down' = 'down';
  let redisStatus: 'ok' | 'down' = 'down';

  try {
    await prisma.$queryRaw`SELECT 1`;
    dbStatus = 'ok';
  } catch (error) {
    logger.error('Database health check failed', { error });
  }

  try {
    await redisClient.ping();
    redisStatus = 'ok';
  } catch (error) {
    logger.error('Redis health check failed', { error });
  }

  if (dbStatus === 'ok' && redisStatus === 'ok') {
    return res.status(200).json({
      ok: true,
      service: 'api',
      db: dbStatus,
      redis: redisStatus,
      timestamp,
    });
  }

  return next(
    new ApiError('One or more dependencies are unavailable', 500, 'DEPENDENCY_UNAVAILABLE', {
      db: dbStatus,
      redis: redisStatus,
      timestamp,
    }),
  );
});

export default router;
