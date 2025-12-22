import type { Request, Response, NextFunction } from 'express';
import { ApiError } from './errorHandler';

export const notFound = (_req: Request, _res: Response, next: NextFunction): void => {
  next(new ApiError('Route not found', 404, 'NOT_FOUND'));
};
