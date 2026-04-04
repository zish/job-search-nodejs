import type { Request, Response, NextFunction } from 'express';
import type { ZodSchema } from 'zod';

/**
 * Returns an Express middleware that validates req.body against the given Zod schema.
 * On success, req.body is replaced with the parsed (and coerced) value.
 * On failure, the ZodError is forwarded to the next error handler.
 */
export function validateBody(schema: ZodSchema) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      next(result.error);
      return;
    }
    req.body = result.data;
    next();
  };
}
