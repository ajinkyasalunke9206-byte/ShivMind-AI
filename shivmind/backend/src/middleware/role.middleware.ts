// src/middleware/role.middleware.ts
import { Request, Response, NextFunction } from 'express';
import { sendError } from '../utils/response';

/**
 * Restrict access to specific roles
 * Usage: authorize('ADMIN') or authorize('ADMIN', 'USER')
 */
export const authorize = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      sendError(res, 'Authentication required', 401);
      return;
    }

    if (!roles.includes(req.user.role)) {
      sendError(res, 'Insufficient permissions', 403);
      return;
    }

    next();
  };
};
