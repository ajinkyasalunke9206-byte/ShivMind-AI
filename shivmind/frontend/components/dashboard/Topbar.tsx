// components/dashboard/Topbar.tsx
import { Bell, Search, Menu } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { getInitials } from '../../utils/helpers';
import { useState } from 'react';

interface TopbarProps {
  title: string;
  subtitle?: string;
}

export default function Topbar({ title, subtitle }: TopbarProps) {
  const { user } = useAuth();
  const [hasNotifications] = useState(true);

  return (
    <header className="h-16 bg-white border-b border-indigo-50 flex items-center px-6 gap-4 sticky top-0 z-30">
      {/* Page title */}
      <div className="flex-1">
        <h1 className="text-lg font-semibold text-slate-800 font-display">{title}</h1>
        {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
      </div>

      {/* Search */}
      <div className="hidden md:flex items-center gap-2 bg-slate-50 border border-slate-100 rounded-xl px-3 py-2 w-56">
        <Search className="w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent text-sm text-slate-600 placeholder-slate-400 flex-1 focus:outline-none"
        />
      </div>

      {/* Notifications */}
      <button className="relative w-9 h-9 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-100 transition-all">
        <Bell className="w-4 h-4" />
        {hasNotifications && (
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-400" />
        )}
      </button>

      {/* User avatar */}
      <div className="flex items-center gap-2.5 cursor-pointer group">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
          {user ? getInitials(user.name) : '?'}
        </div>
        <div className="hidden sm:block">
          <p className="text-sm font-medium text-slate-700 leading-none">{user?.name}</p>
          <p className="text-xs text-slate-400 mt-0.5">{user?.plan} Plan</p>
        </div>
      </div>
    </header>
  );
}
