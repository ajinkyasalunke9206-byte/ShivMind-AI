// pages/dashboard/activity.tsx
import { useEffect, useState } from 'react';
import Head from 'next/head';
import { motion } from 'framer-motion';
import { Activity, LogIn, LogOut, Settings, Key, BarChart2, User, FileText } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { analyticsService } from '../../services/analytics.service';
import { formatDate, getActivityColor } from '../../utils/helpers';

const activityIcons: Record<string, React.ComponentType<any>> = {
  LOGIN: LogIn,
  LOGOUT: LogOut,
  PROFILE_UPDATE: User,
  PASSWORD_CHANGE: Key,
  API_CALL: Activity,
  REPORT_GENERATED: FileText,
  SETTINGS_CHANGED: Settings,
};

const mockLogs = [
  { id: '1', type: 'LOGIN', description: 'Signed in successfully', createdAt: new Date().toISOString(), ipAddress: '192.168.1.1', user: { name: 'Admin User', email: 'admin@shivmind.ai' } },
  { id: '2', type: 'API_CALL', description: 'Generated AI report', createdAt: new Date(Date.now() - 3600000).toISOString(), ipAddress: '192.168.1.1', user: { name: 'Admin User', email: 'admin@shivmind.ai' } },
  { id: '3', type: 'PROFILE_UPDATE', description: 'Profile updated', createdAt: new Date(Date.now() - 7200000).toISOString(), ipAddress: '10.0.0.1', user: { name: 'Demo User', email: 'user@shivmind.ai' } },
  { id: '4', type: 'SETTINGS_CHANGED', description: 'Updated system settings', createdAt: new Date(Date.now() - 86400000).toISOString(), ipAddress: '10.0.0.2', user: { name: 'Admin User', email: 'admin@shivmind.ai' } },
  { id: '5', type: 'REPORT_GENERATED', description: 'Monthly analytics report generated', createdAt: new Date(Date.now() - 172800000).toISOString(), ipAddress: '192.168.1.1', user: { name: 'Admin User', email: 'admin@shivmind.ai' } },
  { id: '6', type: 'PASSWORD_CHANGE', description: 'Password changed', createdAt: new Date(Date.now() - 259200000).toISOString(), ipAddress: '10.0.0.1', user: { name: 'Demo User', email: 'user@shivmind.ai' } },
  { id: '7', type: 'API_CALL', description: 'Batch processed 500 documents', createdAt: new Date(Date.now() - 345600000).toISOString(), ipAddress: '10.0.0.1', user: { name: 'Demo User', email: 'user@shivmind.ai' } },
  { id: '8', type: 'LOGOUT', description: 'Signed out', createdAt: new Date(Date.now() - 432000000).toISOString(), ipAddress: '192.168.1.1', user: { name: 'Admin User', email: 'admin@shivmind.ai' } },
];

export default function ActivityPage() {
  const [logs, setLogs] = useState(mockLogs);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await analyticsService.getActivity();
        if (data?.logs?.length > 0) {
          setLogs(data.logs);
        }
      } catch {
        // use mock data
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const getRelativeTime = (date: string) => {
    const diff = Date.now() - new Date(date).getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <>
      <Head><title>Activity — ShivMind AI</title></Head>
      <DashboardLayout title="Activity Log" subtitle="All recent actions and events">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl border border-slate-100 overflow-hidden"
        >
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-display font-semibold text-slate-800">Recent Activity</h3>
            <span className="text-xs text-slate-400 bg-slate-50 px-2.5 py-1 rounded-full">{logs.length} events</span>
          </div>

          <div className="divide-y divide-slate-50">
            {logs.map((log, i) => {
              const Icon = activityIcons[log.type] || Activity;
              const colorClass = getActivityColor(log.type);

              return (
                <motion.div
                  key={log.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-start gap-4 px-6 py-4 hover:bg-slate-50 transition-colors"
                >
                  <div className={`w-9 h-9 rounded-xl bg-slate-50 flex items-center justify-center flex-shrink-0 ${colorClass}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800">{log.description}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-slate-400">{log.user?.name || 'Unknown'}</span>
                      <span className="text-slate-200">•</span>
                      <span className="text-xs text-slate-400">{log.ipAddress}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full bg-slate-50 ${colorClass}`}>
                      {log.type.replace('_', ' ')}
                    </span>
                    <span className="text-xs text-slate-400">{getRelativeTime(log.createdAt)}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </DashboardLayout>
    </>
  );
}
