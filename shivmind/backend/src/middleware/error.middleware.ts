// src/middleware/error.middleware.ts
import { Request, Response, NextFunction } from 'express';
import { sendError } from '../utils/response';

/**
 * 404 handler for unmatched routes
 */
export const notFoundHandler = (req: Request, res: Response): void => {
  sendError(res, `Route not found: ${req.method} ${req.path}`, 404);
};

/**
 * Global error handler
 */
export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  console.error('Unhandled error:', err.message);

  // Handle known error types
  if (err.message === 'Not allowed by CORS') {
    sendError(res, 'CORS policy violation', 403);
    return;
  }

  sendError(
    res,
    process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message,
    500
  );
};
