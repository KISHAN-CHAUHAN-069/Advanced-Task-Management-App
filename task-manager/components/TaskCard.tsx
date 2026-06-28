'use client';

import React from 'react';
import { Draggable } from '@hello-pangea/dnd';
import { Task } from '../types/task';
import { PRIORITY_DETAILS } from '../constants';
import { formatDate, isOverdue } from '../utils/dateUtils';
import { Pencil, Trash2, Calendar, AlertTriangle, CheckCircle2, Circle } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  index: number;
  onEdit: (task: Task) => void;
  onDeleteClick: (id: string) => void;
  onToggleComplete: (task: Task) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  index,
  onEdit,
  onDeleteClick,
  onToggleComplete,
}) => {
  const details = PRIORITY_DETAILS[task.priority];
  const overdue = isOverdue(task.dueDate, task.completed);

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          style={{
            ...provided.draggableProps.style,
          }}
          className={`flex flex-col gap-3 p-4 rounded-2xl bg-slate-900/40 border ${
            snapshot.isDragging 
              ? 'border-indigo-500/60 shadow-xl shadow-indigo-950/20 bg-slate-900/80 scale-[1.02] ring-2 ring-indigo-500/30' 
              : 'border-slate-800/80 hover:border-slate-700/80'
          } border-l-4 ${details.borderLeftColor} backdrop-blur-md transition-all duration-200 group`}
        >
          {/* Card Header (Checkbox & Title & Action Buttons) */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5 flex-1 min-w-0">
              <button
                type="button"
                onClick={() => onToggleComplete(task)}
                className="mt-0.5 text-slate-500 hover:text-indigo-400 hover:scale-105 active:scale-95 transition-all flex-shrink-0"
              >
                {task.completed ? (
                  <CheckCircle2 className="h-5 w-5 text-indigo-400 fill-indigo-400/10" />
                ) : (
                  <Circle className="h-5 w-5 text-slate-600 hover:text-slate-400" />
                )}
              </button>
              
              <div className="flex-1 min-w-0">
                <h4
                  className={`text-sm font-semibold tracking-wide truncate ${
                    task.completed ? 'text-slate-500 line-through decoration-slate-600' : 'text-slate-100'
                  }`}
                >
                  {task.title}
                </h4>
                {task.description && (
                  <p
                    className={`text-xs mt-1 leading-relaxed line-clamp-2 ${
                      task.completed ? 'text-slate-600' : 'text-slate-400'
                    }`}
                  >
                    {task.description}
                  </p>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-200">
              <button
                onClick={() => onEdit(task)}
                className="p-1 text-slate-500 hover:text-indigo-400 rounded-lg hover:bg-slate-800/60 transition-colors"
                type="button"
                aria-label="Edit task"
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => onDeleteClick(task.id)}
                className="p-1 text-slate-500 hover:text-rose-400 rounded-lg hover:bg-slate-800/60 transition-colors"
                type="button"
                aria-label="Delete task"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Card Footer (Badges & Dates) */}
          <div className="flex items-center justify-between flex-wrap gap-2 pt-2 border-t border-slate-850">
            {/* Priority Tag */}
            <span
              className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase border ${details.badgeText} ${details.badgeBg}`}
            >
              {task.priority}
            </span>

            {/* Due Date Indicator */}
            {task.dueDate && (
              <div
                className={`flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-md border ${
                  overdue
                    ? 'text-rose-400 bg-rose-500/10 border-rose-500/20'
                    : 'text-slate-400 bg-slate-950/40 border-slate-850'
                }`}
              >
                {overdue ? (
                  <AlertTriangle className="h-3 w-3 flex-shrink-0 animate-pulse text-rose-400" />
                ) : (
                  <Calendar className="h-3 w-3 flex-shrink-0 text-slate-500" />
                )}
                <span>{formatDate(task.dueDate)}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </Draggable>
  );
};
