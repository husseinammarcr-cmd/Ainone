import http from 'http';
import './config/env';
import app from './app';
import { prisma } from './db';
import { connectRedis, redisClient } from './clients/redis';
import { logger } from './utils/logger';

const port = Number(process.env.PORT) || 3001;

const startServer = async (): Promise<void> => {
  try {
    await connectRedis();
  } catch (error) {
    logger.error('Redis connection failed during startup', { error });
  }

  const server = http.createServer(app);

  server.listen(port, '0.0.0.0', () => {
    logger.info(`Server running at http://127.0.0.1:${port}`);
  });

  const shutdown = async () => {
    logger.info('Shutting down server...');
    server.close(async () => {
      await prisma.$disconnect();
      if (redisClient.isOpen) {
        await redisClient.quit();
      }
      logger.info('Cleanup complete.');
      process.exit(0);
    });
  };

  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
};

startServer().catch((error) => {
  logger.error('Failed to start server', { error });
  process.exit(1);
});
