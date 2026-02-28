// src/controllers/analytics.controller.ts
import { Request, Response } from 'express';
import prisma from '../config/database';
import { sendSuccess, sendError } from '../utils/response';

/**
 * GET /api/analytics/overview
 * Dashboard overview stats for the authenticated user
 */
export const getOverview = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const isAdmin = req.user!.role === 'ADMIN';

    if (isAdmin) {
      // Admin sees global stats
      const [totalUsers, activeUsers, totalRequests, recentActivity] = await Promise.all([
        prisma.user.count(),
        prisma.user.count({ where: { isActive: true } }),
        prisma.userAnalytics.aggregate({ _sum: { totalRequests: true } }),
        prisma.activityLog.count({
          where: { createdAt: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) } },
        }),
      ]);

      sendSuccess(res, {
        totalUsers,
        activeUsers,
        totalRequests: totalRequests._sum.totalRequests || 0,
        recentActivity,
        role: 'ADMIN',
      });
    } else {
      // Regular user sees own stats
      const analytics = await prisma.userAnalytics.findUnique({
        where: { userId },
      });

      const activityCount = await prisma.activityLog.count({ where: { userId } });

      sendSuccess(res, {
        totalRequests: analytics?.totalRequests || 0,
        successRequests: analytics?.successRequests || 0,
        failedRequests: analytics?.failedRequests || 0,
        tokensUsed: Number(analytics?.tokensUsed || 0),
        activityCount,
        role: 'USER',
      });
    }
  } catch (error) {
    console.error('Overview error:', error);
    sendError(res, 'Failed to get overview');
  }
};

/**
 * GET /api/analytics/charts
 * Time-series data for charts (last 7 days)
 */
export const getChartData = async (req: Request, res: Response): Promise<void> => {
  try {
    // Generate last 7 days of mock/seed data
    const days = 7;
    const chartData = [];

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);

      const dayLabel = date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

      chartData.push({
        date: dayLabel,
        requests: Math.floor(Math.random() * 500) + 100,
        users: Math.floor(Math.random() * 50) + 10,
        tokens: Math.floor(Math.random() * 10000) + 1000,
        revenue: parseFloat((Math.random() * 500 + 100).toFixed(2)),
      });
    }

    sendSuccess(res, { chartData });
  } catch (error) {
    console.error('Chart data error:', error);
    sendError(res, 'Failed to get chart data');
  }
};

/**
 * GET /api/analytics/activity
 * Recent activity logs
 */
export const getActivity = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const isAdmin = req.user!.role === 'ADMIN';
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const where = isAdmin ? {} : { userId };

    const [logs, total] = await Promise.all([
      prisma.activityLog.findMany({
        where,
        skip,
        take: limit,
        include: {
          user: {
            select: { id: true, name: true, email: true, avatar: true },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.activityLog.count({ where }),
    ]);

    sendSuccess(res, {
      logs,
      pagination: { total, page, limit, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    console.error('Activity error:', error);
    sendError(res, 'Failed to get activity logs');
  }
};
