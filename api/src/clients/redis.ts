import { createClient, RedisClientType } from 'redis';
import { logger } from '../utils/logger';

const redisUrl = process.env.REDIS_URL || 'redis://127.0.0.1:6379';

export const redisClient: RedisClientType = createClient({ url: redisUrl });

let isConnecting = false;

export const connectRedis = async (): Promise<void> => {
  if (redisClient.isOpen || isConnecting) {
    return;
  }

  isConnecting = true;
  try {
    await redisClient.connect();
    redisClient.on('error', (err) => {
      logger.error('Redis client error', { error: err.message });
    });
    logger.info('Connected to Redis');
  } catch (error) {
    logger.error('Failed to connect to Redis', { error });
    throw error;
  } finally {
    isConnecting = false;
  }
};
