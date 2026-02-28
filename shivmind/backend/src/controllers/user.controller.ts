// src/controllers/user.controller.ts
import { Request, Response } from 'express';
import prisma from '../config/database';
import { hashPassword, comparePassword } from '../utils/hash';
import { sendSuccess, sendError } from '../utils/response';

/**
 * GET /api/users/profile
 * Get authenticated user's profile
 */
export const getProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        avatar: true,
        bio: true,
        company: true,
        jobTitle: true,
        phone: true,
        plan: true,
        isEmailVerified: true,
        createdAt: true,
        updatedAt: true,
        analytics: {
          select: {
            totalRequests: true,
            successRequests: true,
            failedRequests: true,
            tokensUsed: true,
            lastActivityAt: true,
          },
        },
      },
    });

    if (!user) {
      sendError(res, 'User not found', 404);
      return;
    }

    sendSuccess(res, user, 'Profile retrieved');
  } catch (error) {
    console.error('Get profile error:', error);
    sendError(res, 'Failed to retrieve profile');
  }
};

/**
 * PUT /api/users/profile
 * Update authenticated user's profile
 */
export const updateProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, bio, company, jobTitle, phone, avatar } = req.body;

    const user = await prisma.user.update({
      where: { id: req.user!.userId },
      data: { name, bio, company, jobTitle, phone, avatar },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        avatar: true,
        bio: true,
        company: true,
        jobTitle: true,
        phone: true,
        plan: true,
        updatedAt: true,
      },
    });

    await prisma.activityLog.create({
      data: {
        userId: req.user!.userId,
        type: 'PROFILE_UPDATE',
        description: 'Profile updated',
        ipAddress: req.ip,
      },
    });

    sendSuccess(res, user, 'Profile updated successfully');
  } catch (error) {
    console.error('Update profile error:', error);
    sendError(res, 'Failed to update profile');
  }
};

/**
 * PUT /api/users/password
 * Change authenticated user's password
 */
export const changePassword = async (req: Request, res: Response): Promise<void> => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await prisma.user.findUnique({
      where: { id: req.user!.userId },
      select: { id: true, password: true },
    });

    if (!user) {
      sendError(res, 'User not found', 404);
      return;
    }

    const isValid = await comparePassword(currentPassword, user.password);
    if (!isValid) {
      sendError(res, 'Current password is incorrect', 400);
      return;
    }

    const hashedPassword = await hashPassword(newPassword);

    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashedPassword },
    });

    // Invalidate all refresh tokens on password change
    await prisma.refreshToken.deleteMany({ where: { userId: user.id } });

    await prisma.activityLog.create({
      data: {
        userId: user.id,
        type: 'PASSWORD_CHANGE',
        description: 'Password changed — all sessions invalidated',
        ipAddress: req.ip,
      },
    });

    sendSuccess(res, null, 'Password changed successfully. Please log in again.');
  } catch (error) {
    console.error('Change password error:', error);
    sendError(res, 'Failed to change password');
  }
};

/**
 * GET /api/users — Admin only
 * List all users
 */
export const listUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 20;
    const skip = (page - 1) * limit;
    const search = req.query.search as string | undefined;

    const where = search
      ? {
          OR: [
            { name: { contains: search, mode: 'insensitive' as const } },
            { email: { contains: search, mode: 'insensitive' as const } },
          ],
        }
      : {};

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        skip,
        take: limit,
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          plan: true,
          isActive: true,
          createdAt: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.user.count({ where }),
    ]);

    sendSuccess(res, {
      users,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('List users error:', error);
    sendError(res, 'Failed to list users');
  }
};

/**
 * DELETE /api/users/:id — Admin only
 */
export const deleteUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    if (id === req.user!.userId) {
      sendError(res, 'Cannot delete your own account', 400);
      return;
    }

    await prisma.user.delete({ where: { id } });

    sendSuccess(res, null, 'User deleted successfully');
  } catch {
    sendError(res, 'Failed to delete user');
  }
};
