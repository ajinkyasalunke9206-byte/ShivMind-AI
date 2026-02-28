// src/controllers/auth.controller.ts
import { Request, Response } from 'express';
import prisma from '../config/database';
import { hashPassword, comparePassword } from '../utils/hash';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/jwt';
import { sendSuccess, sendCreated, sendError } from '../utils/response';
import { v4 as uuidv4 } from 'uuid';

/**
 * POST /api/auth/register
 * Register a new user account
 */
export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      sendError(res, 'Email already registered', 409);
      return;
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create user + analytics record in transaction
    const user = await prisma.$transaction(async (tx) => {
      const newUser = await tx.user.create({
        data: {
          name,
          email,
          password: hashedPassword,
        },
        select: { id: true, name: true, email: true, role: true, createdAt: true },
      });

      // Create analytics record
      await tx.userAnalytics.create({ data: { userId: newUser.id } });

      return newUser;
    });

    // Generate tokens
    const tokenPayload = { userId: user.id, email: user.email, role: user.role };
    const accessToken = signAccessToken(tokenPayload);
    const refreshToken = signRefreshToken(tokenPayload);

    // Store refresh token
    const refreshExpiry = new Date();
    refreshExpiry.setDate(refreshExpiry.getDate() + 30);

    await prisma.refreshToken.create({
      data: {
        token: refreshToken,
        userId: user.id,
        expiresAt: refreshExpiry,
      },
    });

    // Log activity
    await prisma.activityLog.create({
      data: {
        userId: user.id,
        type: 'LOGIN',
        description: 'Account created and signed in',
        ipAddress: req.ip,
        userAgent: req.headers['user-agent'],
      },
    });

    sendCreated(res, { user, accessToken, refreshToken }, 'Account created successfully');
  } catch (error) {
    console.error('Register error:', error);
    sendError(res, 'Registration failed');
  }
};

/**
 * POST /api/auth/login
 * Authenticate user and return tokens
 */
export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        name: true,
        email: true,
        password: true,
        role: true,
        isActive: true,
        avatar: true,
        plan: true,
      },
    });

    if (!user) {
      sendError(res, 'Invalid email or password', 401);
      return;
    }

    if (!user.isActive) {
      sendError(res, 'Account has been deactivated', 403);
      return;
    }

    // Verify password
    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
      sendError(res, 'Invalid email or password', 401);
      return;
    }

    // Generate tokens
    const tokenPayload = { userId: user.id, email: user.email, role: user.role };
    const accessToken = signAccessToken(tokenPayload);
    const refreshToken = signRefreshToken(tokenPayload);

    // Store refresh token
    const refreshExpiry = new Date();
    refreshExpiry.setDate(refreshExpiry.getDate() + 30);

    await prisma.refreshToken.create({
      data: {
        token: refreshToken,
        userId: user.id,
        expiresAt: refreshExpiry,
      },
    });

    // Log activity
    await prisma.activityLog.create({
      data: {
        userId: user.id,
        type: 'LOGIN',
        description: 'Signed in successfully',
        ipAddress: req.ip,
        userAgent: req.headers['user-agent'],
      },
    });

    const { password: _, ...userWithoutPassword } = user;

    sendSuccess(
      res,
      { user: userWithoutPassword, accessToken, refreshToken },
      'Login successful'
    );
  } catch (error) {
    console.error('Login error:', error);
    sendError(res, 'Login failed');
  }
};

/**
 * POST /api/auth/refresh
 * Get new access token using refresh token
 */
export const refreshToken = async (req: Request, res: Response): Promise<void> => {
  try {
    const { refreshToken: token } = req.body;

    if (!token) {
      sendError(res, 'Refresh token required', 401);
      return;
    }

    // Verify token signature
    const payload = verifyRefreshToken(token);

    // Check token exists in DB and not expired
    const storedToken = await prisma.refreshToken.findUnique({
      where: { token },
    });

    if (!storedToken || storedToken.expiresAt < new Date()) {
      sendError(res, 'Invalid or expired refresh token', 401);
      return;
    }

    // Generate new access token
    const accessToken = signAccessToken({
      userId: payload.userId,
      email: payload.email,
      role: payload.role,
    });

    sendSuccess(res, { accessToken }, 'Token refreshed');
  } catch {
    sendError(res, 'Invalid refresh token', 401);
  }
};

/**
 * POST /api/auth/logout
 * Invalidate refresh token
 */
export const logout = async (req: Request, res: Response): Promise<void> => {
  try {
    const { refreshToken: token } = req.body;

    if (token) {
      await prisma.refreshToken.deleteMany({ where: { token } });
    }

    // Log activity
    if (req.user) {
      await prisma.activityLog.create({
        data: {
          userId: req.user.userId,
          type: 'LOGOUT',
          description: 'Signed out',
          ipAddress: req.ip,
        },
      });
    }

    sendSuccess(res, null, 'Logged out successfully');
  } catch (error) {
    console.error('Logout error:', error);
    sendError(res, 'Logout failed');
  }
};

/**
 * POST /api/auth/forgot-password
 * Initiate password reset (simplified — no email in this version)
 */
export const forgotPassword = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });

    // Always return success to prevent email enumeration
    if (user) {
      // In production: generate reset token, store in DB, send email
      // For now, log the request
      await prisma.activityLog.create({
        data: {
          userId: user.id,
          type: 'SETTINGS_CHANGED',
          description: 'Password reset requested',
          ipAddress: req.ip,
        },
      });
    }

    sendSuccess(
      res,
      null,
      'If that email exists, a reset link has been sent.'
    );
  } catch {
    sendError(res, 'Request failed');
  }
};
