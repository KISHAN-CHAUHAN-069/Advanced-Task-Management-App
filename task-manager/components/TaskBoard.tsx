'use client';

import React, { useState, useMemo } from 'react';
import { DragDropContext, DropResult } from '@hello-pangea/dnd';
import { useTasks } from '../hooks/useTasks';
import { Task, Priority, FilterState } from '../types/task';
import { PRIORITIES, DEFAULT_FILTERS } from '../constants';
import { filterTasks } from '../utils/taskUtils';
import { TaskColumn } from './TaskColumn';
import { SearchBar } from './SearchBar';
import { FilterBar } from './FilterBar';
import { TaskModal } from './TaskModal';
import { ConfirmDialog } from './ConfirmDialog';
import { Plus, ListTodo, CheckCircle2, Clock, Flame, Info } from 'lucide-react';

export const TaskBoard: React.FC = () => {
  const {
    tasks,
    isLoaded,
    addTask,
    updateTask,
    deleteTask,
    reorderTasks,
  } = useTasks();

  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  
  // Modals & Dialogs State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);
  
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [taskToDeleteId, setTaskToDeleteId] = useState<string | null>(null);

  // Memoized Filtered Tasks
  const filteredTaskList = useMemo(() => {
    return filterTasks(tasks, searchQuery, filters);
  }, [tasks, searchQuery, filters]);

  // Statistics
  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const pending = total - completed;
    const highPending = tasks.filter((t) => t.priority === 'high' && !t.completed).length;

    return { total, completed, pending, highPending };
  }, [tasks]);

  // Handle Drag End with index mapping for filters
  const onDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;
    if (!destination) return;

    if (source.droppableId === destination.droppableId && source.index === destination.index) {
      return;
    }

    const sourcePriority = source.droppableId as Priority;
    const targetPriority = destination.droppableId as Priority;

    // Get sorted full tasks for source & destination columns
    const fullSourceTasks = tasks
      .filter((t) => t.priority === sourcePriority)
      .sort((a, b) => a.order - b.order);
    const fullTargetTasks = tasks
      .filter((t) => t.priority === targetPriority)
      .sort((a, b) => a.order - b.order);

    // Get sorted filtered tasks for source & destination columns
    const filteredSourceTasks = filteredTaskList
      .filter((t) => t.priority === sourcePriority)
      .sort((a, b) => a.order - b.order);
    const filteredTargetTasks = filteredTaskList
      .filter((t) => t.priority === targetPriority)
      .sort((a, b) => a.order - b.order);

    // Map source index from filtered view to full list
    const fullSourceIndex = fullSourceTasks.findIndex((t) => t.id === draggableId);
    if (fullSourceIndex === -1) return;

    // Map destination index from filtered view to full list
    let fullDestinationIndex = destination.index;

    if (sourcePriority === targetPriority) {
      if (destination.index < filteredSourceTasks.length) {
        const targetTask = filteredSourceTasks[destination.index];
        fullDestinationIndex = fullSourceTasks.findIndex((t) => t.id === targetTask.id);
      } else {
        fullDestinationIndex = fullSourceTasks.length - 1;
      }
    } else {
      if (destination.index < filteredTargetTasks.length) {
        const targetTask = filteredTargetTasks[destination.index];
        fullDestinationIndex = fullTargetTasks.findIndex((t) => t.id === targetTask.id);
      } else {
        fullDestinationIndex = fullTargetTasks.length;
      }
    }

    reorderTasks(
      { droppableId: source.droppableId, index: fullSourceIndex },
      { droppableId: destination.droppableId, index: fullDestinationIndex }
    );
  };

  // Actions
  const handleOpenCreateModal = () => {
    setTaskToEdit(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (task: Task) => {
    setTaskToEdit(task);
    setIsModalOpen(true);
  };

  const handleSaveTask = (taskData: Omit<Task, 'id' | 'createdAt' | 'order' | 'completed'> | Task) => {
    if (taskToEdit) {
      updateTask(taskData as Task);
    } else {
      addTask(taskData as Omit<Task, 'id' | 'createdAt' | 'order' | 'completed'>);
    }
  };

  const handleDeleteClick = (id: string) => {
    setTaskToDeleteId(id);
    setIsConfirmOpen(true);
  };

  const handleConfirmDelete = () => {
    if (taskToDeleteId) {
      deleteTask(taskToDeleteId);
      setTaskToDeleteId(null);
    }
  };

  const handleToggleComplete = (task: Task) => {
    updateTask({
      ...task,
      completed: !task.completed,
    });
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setFilters(DEFAULT_FILTERS);
  };

  // Skeleton Loader for Hydration
  if (!isLoaded) {
    return (
      <div className="w-full flex flex-col gap-6 animate-pulse">
        {/* Stats Skeleton */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-24 bg-slate-900/30 border border-slate-800/40 rounded-3xl" />
          ))}
        </div>
        {/* Search & Filters Skeleton */}
        <div className="h-16 bg-slate-900/30 border border-slate-800/40 rounded-2xl" />
        {/* Columns Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-[480px] bg-slate-900/20 border border-slate-800/30 rounded-3xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-6">
      
      {/* Statistics Dashboard */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Tasks */}
        <div className="p-5 bg-slate-900/40 border border-slate-800/80 rounded-3xl backdrop-blur-md flex items-center gap-4 hover:border-slate-700/60 transition-all">
          <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-2xl">
            <ListTodo className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Tasks</p>
            <h4 className="text-2xl font-bold text-slate-100 mt-0.5">{stats.total}</h4>
          </div>
        </div>

        {/* Pending Tasks */}
        <div className="p-5 bg-slate-900/40 border border-slate-800/80 rounded-3xl backdrop-blur-md flex items-center gap-4 hover:border-slate-700/60 transition-all">
          <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-2xl">
            <Clock className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Pending</p>
            <h4 className="text-2xl font-bold text-slate-100 mt-0.5">{stats.pending}</h4>
          </div>
        </div>

        {/* Completed Tasks */}
        <div className="p-5 bg-slate-900/40 border border-slate-800/80 rounded-3xl backdrop-blur-md flex items-center gap-4 hover:border-slate-700/60 transition-all">
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-2xl">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Completed</p>
            <h4 className="text-2xl font-bold text-slate-100 mt-0.5">{stats.completed}</h4>
          </div>
        </div>

        {/* High Priority Urgent Tasks */}
        <div className="p-5 bg-slate-900/40 border border-slate-800/80 rounded-3xl backdrop-blur-md flex items-center gap-4 hover:border-slate-700/60 transition-all">
          <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-2xl">
            <Flame className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Urgent (High)</p>
            <h4 className="text-2xl font-bold text-slate-100 mt-0.5">{stats.highPending}</h4>
          </div>
        </div>
      </div>

      {/* Action Row: Search & Filters & Add Button */}
      <div className="flex flex-col xl:flex-row gap-4 items-stretch xl:items-center justify-between">
        <div className="flex flex-col md:flex-row gap-3 flex-1 md:items-end">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <FilterBar filters={filters} onFilterChange={setFilters} onReset={handleResetFilters} />
        </div>
        
        <button
          onClick={handleOpenCreateModal}
          className="flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 hover:shadow-md hover:shadow-indigo-950/15 rounded-2xl transition-all duration-150 cursor-pointer"
          type="button"
        >
          <Plus className="h-4.5 w-4.5" />
          <span>Add Task</span>
        </button>
      </div>

      {/* Info Warning Banner when filters are active */}
      {(searchQuery || filters.priority !== 'all' || filters.status !== 'all' || filters.dueDateRange !== 'all') && (
        <div className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-indigo-500/5 border border-indigo-500/15 text-indigo-400 text-xs">
          <Info className="h-4 w-4 flex-shrink-0" />
          <span>Active filters will isolate drag-and-drop updates. Cards will remain relative to the subset. Clear filters to reorder the entire backlog.</span>
        </div>
      )}

      {/* Drag & Drop Columns Grid */}
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {PRIORITIES.map((priority) => {
            // Filter tasks matching this priority
            const columnTasks = filteredTaskList
              .filter((t) => t.priority === priority)
              .sort((a, b) => a.order - b.order);

            return (
              <TaskColumn
                key={priority}
                priority={priority}
                tasks={columnTasks}
                onEditTask={handleOpenEditModal}
                onDeleteTaskClick={handleDeleteClick}
                onToggleComplete={handleToggleComplete}
              />
            );
          })}
        </div>
      </DragDropContext>

      {/* Modals */}
      {isModalOpen && (
        <TaskModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveTask}
          taskToEdit={taskToEdit}
          key={taskToEdit ? taskToEdit.id : 'new-task'}
        />
      )}

      <ConfirmDialog
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Task"
        message="Are you sure you want to delete this task? This action cannot be undone."
      />
    </div>
  );
};
