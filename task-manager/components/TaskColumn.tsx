'use client';

import React from 'react';
import { Droppable } from '@hello-pangea/dnd';
import { Task, Priority } from '../types/task';
import { PRIORITY_DETAILS } from '../constants';
import { TaskCard } from './TaskCard';
import { Sparkles } from 'lucide-react';

interface TaskColumnProps {
  priority: Priority;
  tasks: Task[];
  onEditTask: (task: Task) => void;
  onDeleteTaskClick: (id: string) => void;
  onToggleComplete: (task: Task) => void;
}

export const TaskColumn: React.FC<TaskColumnProps> = ({
  priority,
  tasks,
  onEditTask,
  onDeleteTaskClick,
  onToggleComplete,
}) => {
  const details = PRIORITY_DETAILS[priority];

  return (
    <div className="flex flex-col flex-1 min-w-[280px] bg-slate-900/25 border border-slate-800/60 rounded-3xl p-4 backdrop-blur-sm">
      {/* Column Header */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-850">
        <div className="flex items-center gap-2">
          <div className={`w-2.5 h-2.5 rounded-full ${details.textColor.replace('text-', 'bg-')}`} />
          <h3 className="text-sm font-bold text-slate-200 tracking-wider uppercase">
            {details.label}
          </h3>
        </div>
        <span
          className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${details.badgeText} ${details.badgeBg}`}
        >
          {tasks.length}
        </span>
      </div>

      {/* Droppable Area */}
      <Droppable droppableId={priority}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`flex-1 flex flex-col gap-3 min-h-[450px] rounded-2xl p-1 transition-all duration-300 ${
              snapshot.isDraggingOver
                ? 'bg-slate-900/60 shadow-inner ring-1 ring-indigo-500/20'
                : 'bg-transparent'
            }`}
          >
            {tasks.length > 0 ? (
              tasks.map((task, idx) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  index={idx}
                  onEdit={onEditTask}
                  onDeleteClick={onDeleteTaskClick}
                  onToggleComplete={onToggleComplete}
                />
              ))
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center border border-dashed border-slate-800/80 rounded-2xl p-6 text-center text-slate-500 hover:text-slate-400 select-none transition-colors">
                <Sparkles className="h-6 w-6 text-slate-650 mb-2" />
                <p className="text-xs">No tasks in this priority</p>
                <p className="text-[10px] text-slate-600 mt-1">Drag items here or click create</p>
              </div>
            )}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
};
