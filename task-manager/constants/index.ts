import { Priority, FilterState } from '../types/task';

export const PRIORITIES: Priority[] = ['high', 'medium', 'low'];

export interface PriorityDetail {
  label: string;
  color: string;
  textColor: string;
  bgColor: string;
  borderColor: string;
  hoverBorderColor: string;
  badgeBg: string;
  badgeText: string;
  borderLeftColor: string;
  glowColor: string;
}

export const PRIORITY_DETAILS: Record<Priority, PriorityDetail> = {
  high: {
    label: 'High Priority',
    color: 'rose',
    textColor: 'text-rose-400',
    bgColor: 'bg-slate-900/20',
    borderColor: 'border-slate-800/80',
    hoverBorderColor: 'hover:border-slate-700/80',
    badgeBg: 'bg-rose-500/10',
    badgeText: 'text-rose-400 border-rose-500/20',
    borderLeftColor: 'border-l-rose-500',
    glowColor: 'shadow-sm',
  },
  medium: {
    label: 'Medium Priority',
    color: 'amber',
    textColor: 'text-amber-400',
    bgColor: 'bg-slate-900/20',
    borderColor: 'border-slate-800/80',
    hoverBorderColor: 'hover:border-slate-700/80',
    badgeBg: 'bg-amber-500/10',
    badgeText: 'text-amber-400 border-amber-500/20',
    borderLeftColor: 'border-l-amber-500',
    glowColor: 'shadow-sm',
  },
  low: {
    label: 'Low Priority',
    color: 'blue',
    textColor: 'text-blue-400',
    bgColor: 'bg-slate-900/20',
    borderColor: 'border-slate-800/80',
    hoverBorderColor: 'hover:border-slate-700/80',
    badgeBg: 'bg-blue-500/10',
    badgeText: 'text-blue-400 border-blue-500/20',
    borderLeftColor: 'border-l-blue-500',
    glowColor: 'shadow-sm',
  },
};

export const DEFAULT_FILTERS: FilterState = {
  priority: 'all',
  status: 'all',
  dueDateRange: 'all',
};
