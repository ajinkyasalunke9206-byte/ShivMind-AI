// utils/helpers.ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return num.toString();
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function getActivityColor(type: string): string {
  const map: Record<string, string> = {
    LOGIN: 'text-emerald-500',
    LOGOUT: 'text-slate-400',
    PROFILE_UPDATE: 'text-blue-500',
    PASSWORD_CHANGE: 'text-amber-500',
    API_CALL: 'text-indigo-500',
    REPORT_GENERATED: 'text-purple-500',
    SETTINGS_CHANGED: 'text-teal-500',
  };
  return map[type] || 'text-slate-400';
}
