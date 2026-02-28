// components/dashboard/StatsCard.tsx
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '../../utils/helpers';

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: React.ComponentType<{ className?: string }>;
  color: 'indigo' | 'teal' | 'purple' | 'amber' | 'emerald';
  delay?: number;
}

const colorMap = {
  indigo: {
    bg: 'bg-indigo-50',
    icon: 'text-indigo-600',
    iconBg: 'bg-indigo-100',
    gradient: 'from-indigo-500 to-indigo-600',
  },
  teal: {
    bg: 'bg-teal-50',
    icon: 'text-teal-600',
    iconBg: 'bg-teal-100',
    gradient: 'from-teal-500 to-teal-600',
  },
  purple: {
    bg: 'bg-purple-50',
    icon: 'text-purple-600',
    iconBg: 'bg-purple-100',
    gradient: 'from-purple-500 to-purple-600',
  },
  amber: {
    bg: 'bg-amber-50',
    icon: 'text-amber-600',
    iconBg: 'bg-amber-100',
    gradient: 'from-amber-500 to-amber-600',
  },
  emerald: {
    bg: 'bg-emerald-50',
    icon: 'text-emerald-600',
    iconBg: 'bg-emerald-100',
    gradient: 'from-emerald-500 to-emerald-600',
  },
};

export default function StatsCard({ title, value, change, icon: Icon, color, delay = 0 }: StatsCardProps) {
  const colors = colorMap[color];
  const isPositive = (change ?? 0) >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="bg-white rounded-2xl p-6 border border-slate-100 hover:shadow-card-hover transition-all duration-300 group"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500 font-medium">{title}</p>
          <p className="text-2xl font-bold text-slate-800 mt-1 font-display">{value}</p>
          {change !== undefined && (
            <div className={cn(
              'flex items-center gap-1 mt-2 text-xs font-medium',
              isPositive ? 'text-emerald-600' : 'text-red-500'
            )}>
              {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              <span>{isPositive ? '+' : ''}{change}% this week</span>
            </div>
          )}
        </div>
        <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center', colors.iconBg)}>
          <Icon className={cn('w-5 h-5', colors.icon)} />
        </div>
      </div>

      {/* Progress bar decoration */}
      <div className="mt-4 h-1 bg-slate-100 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(85, Math.abs(change || 70))}%` }}
          transition={{ duration: 1, delay: delay + 0.3 }}
          className={cn('h-full rounded-full bg-gradient-to-r', colors.gradient)}
        />
      </div>
    </motion.div>
  );
}
