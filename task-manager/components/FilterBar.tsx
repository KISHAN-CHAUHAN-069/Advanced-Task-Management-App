'use client';

import React from 'react';
import { FilterState, Priority } from '../types/task';
import { CheckSquare, Calendar, SlidersHorizontal } from 'lucide-react';

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  onReset: () => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({ filters, onFilterChange, onReset }) => {
  const updateFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    onFilterChange({
      ...filters,
      [key]: value,
    });
  };

  const hasActiveFilters =
    filters.priority !== 'all' || filters.status !== 'all' || filters.dueDateRange !== 'all';

  return (
    <div className="w-full flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-md">
      <div className="flex flex-wrap items-center gap-4">
        {/* Priority Filter */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Priority</label>
          <div className="relative">
            <select
              value={filters.priority}
              onChange={(e) => updateFilter('priority', e.target.value as Priority | 'all')}
              className="appearance-none bg-slate-950/80 border border-slate-850 rounded-xl px-4 py-2 pr-10 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all cursor-pointer min-w-[140px]"
            >
              <option value="all">All Priorities</option>
              <option value="high">High Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="low">Low Priority</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400">
              <SlidersHorizontal className="h-4 w-4" />
            </div>
          </div>
        </div>

        {/* Status Filter */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</label>
          <div className="relative">
            <select
              value={filters.status}
              onChange={(e) => updateFilter('status', e.target.value as 'all' | 'completed' | 'pending')}
              className="appearance-none bg-slate-950/80 border border-slate-850 rounded-xl px-4 py-2 pr-10 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all cursor-pointer min-w-[140px]"
            >
              <option value="all">All Statuses</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400">
              <CheckSquare className="h-4 w-4" />
            </div>
          </div>
        </div>

        {/* Due Date Filter */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Due Date</label>
          <div className="relative">
            <select
              value={filters.dueDateRange}
              onChange={(e) => updateFilter('dueDateRange', e.target.value as 'all' | 'today' | 'week' | 'overdue')}
              className="appearance-none bg-slate-950/80 border border-slate-850 rounded-xl px-4 py-2 pr-10 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all cursor-pointer min-w-[140px]"
            >
              <option value="all">All Time</option>
              <option value="today">Due Today</option>
              <option value="week">Due This Week</option>
              <option value="overdue">Overdue Tasks</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400">
              <Calendar className="h-4 w-4" />
            </div>
          </div>
        </div>
      </div>

      {hasActiveFilters && (
        <div className="flex items-end mt-4 md:mt-0">
          <button
            onClick={onReset}
            className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-indigo-400 hover:text-indigo-300 bg-indigo-500/5 hover:bg-indigo-500/10 border border-indigo-500/20 rounded-xl transition-all duration-200"
            type="button"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};
