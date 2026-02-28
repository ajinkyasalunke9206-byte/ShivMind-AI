// pages/dashboard/index.tsx
import { useEffect, useState } from 'react';
import Head from 'next/head';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Users,
  Zap,
  DollarSign,
  Activity,
  TrendingUp,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from 'recharts';
import DashboardLayout from '../../components/layout/DashboardLayout';
import StatsCard from '../../components/dashboard/StatsCard';
import { analyticsService } from '../../services/analytics.service';
import { useAuth } from '../../hooks/useAuth';
import { formatNumber } from '../../utils/helpers';

interface OverviewData {
  totalUsers?: number;
  activeUsers?: number;
  totalRequests: number;
  successRequests?: number;
  failedRequests?: number;
  tokensUsed?: number;
  recentActivity?: number;
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [overview, setOverview] = useState<OverviewData | null>(null);
  const [chartData, setChartData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [overviewData, charts] = await Promise.all([
          analyticsService.getOverview(),
          analyticsService.getChartData(),
        ]);
        setOverview(overviewData);
        setChartData(charts.chartData || []);
      } catch {
        // Use demo data if API unavailable
        setOverview({
          totalRequests: 2847,
          successRequests: 2790,
          failedRequests: 57,
          tokensUsed: 4500000,
          totalUsers: 142,
          activeUsers: 89,
        });
        setChartData(
          ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => ({
            date: day,
            requests: Math.floor(Math.random() * 500) + 200,
            users: Math.floor(Math.random() * 50) + 10,
            tokens: Math.floor(Math.random() * 10000) + 2000,
            revenue: Math.floor(Math.random() * 500) + 100,
          }))
        );
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const isAdmin = user?.role === 'ADMIN';

  const cards = isAdmin
    ? [
        {
          title: 'Total Users',
          value: overview ? formatNumber(overview.totalUsers || 0) : '—',
          change: 12,
          icon: Users,
          color: 'indigo' as const,
        },
        {
          title: 'API Requests',
          value: overview ? formatNumber(overview.totalRequests) : '—',
          change: 8,
          icon: Zap,
          color: 'teal' as const,
        },
        {
          title: 'Active Today',
          value: overview ? formatNumber(overview.recentActivity || 0) : '—',
          change: 5,
          icon: Activity,
          color: 'purple' as const,
        },
        {
          title: 'Monthly Revenue',
          value: '$48.2K',
          change: 18,
          icon: DollarSign,
          color: 'emerald' as const,
        },
      ]
    : [
        {
          title: 'Total Requests',
          value: overview ? formatNumber(overview.totalRequests) : '—',
          change: 12,
          icon: Zap,
          color: 'indigo' as const,
        },
        {
          title: 'Successful',
          value: overview ? formatNumber(overview.successRequests || 0) : '—',
          change: 3,
          icon: TrendingUp,
          color: 'emerald' as const,
        },
        {
          title: 'Tokens Used',
          value: overview ? formatNumber(overview.tokensUsed || 0) : '—',
          change: 22,
          icon: BarChart3,
          color: 'purple' as const,
        },
        {
          title: 'Failed Calls',
          value: overview ? formatNumber(overview.failedRequests || 0) : '—',
          change: -5,
          icon: Activity,
          color: 'amber' as const,
        },
      ];

  return (
    <>
      <Head><title>Dashboard — ShivMind AI</title></Head>
      <DashboardLayout title="Dashboard" subtitle={`Welcome back, ${user?.name} 👋`}>
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {cards.map((card, i) => (
            <StatsCard key={card.title} {...card} delay={i * 0.1} />
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Area Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-100 shadow-sm"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-display font-semibold text-slate-800">Request Volume</h3>
                <p className="text-xs text-slate-400 mt-0.5">Last 7 days</p>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-emerald-600 bg-emerald-50 px-2.5 py-1.5 rounded-full">
                <TrendingUp className="w-3 h-3" />
                <span>+12% this week</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="requestsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="tokensGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    background: '#fff',
                    border: '1px solid #e0e7ff',
                    borderRadius: '12px',
                    boxShadow: '0 4px 24px rgba(99,102,241,0.12)',
                    fontSize: '12px',
                  }}
                />
                <Area type="monotone" dataKey="requests" name="Requests" stroke="#6366f1" strokeWidth={2} fill="url(#requestsGrad)" />
                <Area type="monotone" dataKey="tokens" name="Tokens (÷10)" stroke="#14b8a6" strokeWidth={2} fill="url(#tokensGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Bar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm"
          >
            <div className="mb-6">
              <h3 className="font-display font-semibold text-slate-800">Daily Users</h3>
              <p className="text-xs text-slate-400 mt-0.5">Active this week</p>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    background: '#fff',
                    border: '1px solid #e0e7ff',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="users" name="Users" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Quick info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-gradient-to-r from-indigo-600 to-purple-700 rounded-2xl p-6 text-white flex items-center justify-between"
        >
          <div>
            <h3 className="font-display font-semibold text-lg">Need help getting started?</h3>
            <p className="text-indigo-200 text-sm mt-1">Explore our documentation and API guides.</p>
          </div>
          <a
            href="#"
            className="flex-shrink-0 bg-white text-indigo-700 font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-indigo-50 transition-colors"
          >
            View Docs →
          </a>
        </motion.div>
      </DashboardLayout>
    </>
  );
}
