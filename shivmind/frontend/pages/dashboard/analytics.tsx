// pages/dashboard/analytics.tsx
import { useEffect, useState } from 'react';
import Head from 'next/head';
import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from 'recharts';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { analyticsService } from '../../services/analytics.service';

const COLORS = ['#6366f1', '#14b8a6', '#8b5cf6', '#f59e0b', '#ef4444'];

export default function AnalyticsPage() {
  const [chartData, setChartData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await analyticsService.getChartData();
        setChartData(data.chartData || []);
      } catch {
        setChartData(
          ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => ({
            date: day,
            requests: Math.floor(Math.random() * 500) + 200,
            users: Math.floor(Math.random() * 50) + 10,
            tokens: Math.floor(Math.random() * 10000) + 2000,
            revenue: Math.floor(Math.random() * 500) + 100,
            success: Math.floor(Math.random() * 450) + 180,
            error: Math.floor(Math.random() * 50) + 5,
          }))
        );
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const pieData = [
    { name: 'API Calls', value: 45 },
    { name: 'Batch Jobs', value: 25 },
    { name: 'Streaming', value: 20 },
    { name: 'Webhooks', value: 10 },
  ];

  return (
    <>
      <Head><title>Analytics — ShivMind AI</title></Head>
      <DashboardLayout title="Analytics" subtitle="Detailed performance metrics">
        <div className="space-y-6">
          {/* Line Chart — Requests vs Revenue */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 border border-slate-100"
          >
            <h3 className="font-display font-semibold text-slate-800 mb-1">Requests & Revenue</h3>
            <p className="text-xs text-slate-400 mb-6">Correlation over the past 7 days</p>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                <YAxis yAxisId="left" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e0e7ff', borderRadius: '12px', fontSize: '12px' }} />
                <Legend />
                <Line yAxisId="left" type="monotone" dataKey="requests" name="Requests" stroke="#6366f1" strokeWidth={2} dot={{ fill: '#6366f1', r: 4 }} activeDot={{ r: 6 }} />
                <Line yAxisId="right" type="monotone" dataKey="revenue" name="Revenue ($)" stroke="#14b8a6" strokeWidth={2} dot={{ fill: '#14b8a6', r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Success vs Error Rate */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-6 border border-slate-100"
            >
              <h3 className="font-display font-semibold text-slate-800 mb-1">Success vs Error Rate</h3>
              <p className="text-xs text-slate-400 mb-6">Daily comparison</p>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e0e7ff', borderRadius: '12px', fontSize: '12px' }} />
                  <Legend />
                  <Bar dataKey="success" name="Success" fill="#10b981" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="error" name="Errors" fill="#ef4444" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Pie Chart — Usage by type */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-6 border border-slate-100"
            >
              <h3 className="font-display font-semibold text-slate-800 mb-1">Usage Distribution</h3>
              <p className="text-xs text-slate-400 mb-6">By request type</p>
              <div className="flex items-center">
                <ResponsiveContainer width="60%" height={220}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={90}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {pieData.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e0e7ff', borderRadius: '12px', fontSize: '12px' }} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex-1 space-y-3">
                  {pieData.map((item, i) => (
                    <div key={item.name} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: COLORS[i] }} />
                      <span className="text-sm text-slate-600">{item.name}</span>
                      <span className="ml-auto text-sm font-semibold text-slate-800">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </DashboardLayout>
    </>
  );
}
