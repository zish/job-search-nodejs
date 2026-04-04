import type { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import type { Logger } from 'pino';

export interface ApiError extends Error {
  statusCode?: number;
  details?: unknown;
}

export function createErrorHandler(logger: Logger) {
  // 4-argument signature is required by Express to recognise this as an error handler
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  return function errorHandler(err: unknown, req: Request, res: Response, _next: NextFunction): void {
    if (err instanceof ZodError) {
      res.status(400).json({
        error: 'Validation failed',
        details: err.flatten().fieldErrors,
      });
      return;
    }

    const apiErr = err as ApiError;
    const statusCode = apiErr.statusCode ?? 500;
    const message = apiErr.message ?? 'Internal server error';

    if (statusCode >= 500) {
      logger.error({ err, method: req.method, url: req.url }, message);
    } else {
      logger.warn({ method: req.method, url: req.url }, message);
    }

    res.status(statusCode).json({
      error: message,
      ...(apiErr.details !== undefined ? { details: apiErr.details } : {}),
    });
  };
}

/** Convenience factory for a 404 ApiError */
export function notFound(resource: string): ApiError {
  const err = new Error(`${resource} not found`) as ApiError;
  err.statusCode = 404;
  return err;
}
