'use client';

import { useReducer, useEffect, useState, useRef, useCallback } from 'react';
import { Task, Priority } from '../types/task';

type Action =
  | { type: 'SET_TASKS'; payload: Task[] }
  | { type: 'ADD_TASK'; payload: Omit<Task, 'id' | 'createdAt' | 'order' | 'completed'> }
  | { type: 'UPDATE_TASK'; payload: Task }
  | { type: 'DELETE_TASK'; payload: string }
  | {
      type: 'REORDER_TASKS';
      payload: {
        source: { droppableId: string; index: number };
        destination: { droppableId: string; index: number };
      };
    };

function taskReducer(state: Task[], action: Action): Task[] {
  switch (action.type) {
    case 'SET_TASKS':
      return action.payload;

    case 'ADD_TASK': {
      const { priority } = action.payload;
      const samePriorityTasks = state.filter((t) => t.priority === priority);
      const newOrder = samePriorityTasks.length;
      
      const newTask: Task = {
        id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 9),
        createdAt: new Date().toISOString(),
        completed: false,
        order: newOrder,
        ...action.payload,
      };
      
      return [...state, newTask];
    }

    case 'UPDATE_TASK': {
      const updatedTask = action.payload;
      const oldTask = state.find((t) => t.id === updatedTask.id);
      if (!oldTask) return state;

      // If priority has changed, we need to adjust orders in both columns!
      if (oldTask.priority !== updatedTask.priority) {
        // Remove from old priority column and adjust orders
        const sourcePriorityTasks = state
          .filter((t) => t.priority === oldTask.priority && t.id !== oldTask.id)
          .sort((a, b) => a.order - b.order)
          .map((t, idx) => ({ ...t, order: idx }));

        // Add to new priority column at the end and adjust orders
        const targetPriorityTasks = state
          .filter((t) => t.priority === updatedTask.priority)
          .sort((a, b) => a.order - b.order);
        
        const updatedWithNewOrder = {
          ...updatedTask,
          order: targetPriorityTasks.length,
        };

        const otherTasks = state.filter(
          (t) => t.priority !== oldTask.priority && t.priority !== updatedTask.priority
        );

        return [...otherTasks, ...sourcePriorityTasks, ...targetPriorityTasks, updatedWithNewOrder];
      }

      // If priority didn't change, just update the task
      return state.map((t) => (t.id === updatedTask.id ? updatedTask : t));
    }

    case 'DELETE_TASK': {
      const taskToDelete = state.find((t) => t.id === action.payload);
      if (!taskToDelete) return state;

      const remainingTasks = state.filter((t) => t.id !== action.payload);
      
      // Re-index order of the priority column we deleted from
      const updatedPriorityTasks = remainingTasks
        .filter((t) => t.priority === taskToDelete.priority)
        .sort((a, b) => a.order - b.order)
        .map((t, idx) => ({ ...t, order: idx }));

      const otherTasks = remainingTasks.filter((t) => t.priority !== taskToDelete.priority);

      return [...otherTasks, ...updatedPriorityTasks];
    }

    case 'REORDER_TASKS': {
      const { source, destination } = action.payload;
      const sourcePriority = source.droppableId as Priority;
      const targetPriority = destination.droppableId as Priority;

      // 1. Same column reordering
      if (sourcePriority === targetPriority) {
        const columnTasks = state
          .filter((t) => t.priority === sourcePriority)
          .sort((a, b) => a.order - b.order);

        const [removed] = columnTasks.splice(source.index, 1);
        columnTasks.splice(destination.index, 0, removed);

        // Re-index
        const updatedColumnTasks = columnTasks.map((t, idx) => ({ ...t, order: idx }));
        const otherTasks = state.filter((t) => t.priority !== sourcePriority);

        return [...otherTasks, ...updatedColumnTasks];
      }

      // 2. Cross column reordering
      const sourceColumnTasks = state
        .filter((t) => t.priority === sourcePriority)
        .sort((a, b) => a.order - b.order);

      const targetColumnTasks = state
        .filter((t) => t.priority === targetPriority)
        .sort((a, b) => a.order - b.order);

      const [removed] = sourceColumnTasks.splice(source.index, 1);
      
      // Update its priority to target priority
      const updatedRemoved = { ...removed, priority: targetPriority };
      targetColumnTasks.splice(destination.index, 0, updatedRemoved);

      // Re-index both columns
      const updatedSourceTasks = sourceColumnTasks.map((t, idx) => ({ ...t, order: idx }));
      const updatedTargetTasks = targetColumnTasks.map((t, idx) => ({ ...t, order: idx }));

      const otherTasks = state.filter(
        (t) => t.priority !== sourcePriority && t.priority !== targetPriority
      );

      return [...otherTasks, ...updatedSourceTasks, ...updatedTargetTasks];
    }

    default:
      return state;
  }
}

const SEED_TASKS: Task[] = [
  {
    id: 'seed-task-1',
    title: 'Implement Authentication Flow',
    description: 'Set up NextAuth with OAuth providers and configure JWT session storage.',
    priority: 'high',
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    completed: false,
    order: 0,
    createdAt: new Date().toISOString()
  },
  {
    id: 'seed-task-2',
    title: 'Design Board Layout & Visuals',
    description: 'Create glassmorphic columns, responsive grid layout, and priority badges.',
    priority: 'high',
    dueDate: new Date().toISOString(),
    completed: true,
    order: 1,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'seed-task-3',
    title: 'Optimize Bundle Performance',
    description: 'Configure dynamic imports for modal dialog components and analyze dependency tree.',
    priority: 'medium',
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    completed: false,
    order: 0,
    createdAt: new Date().toISOString()
  },
  {
    id: 'seed-task-4',
    title: 'Update Project Documentation',
    description: 'Update the README with installation commands, folder tree, and feature highlights.',
    priority: 'low',
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    completed: false,
    order: 0,
    createdAt: new Date().toISOString()
  },
  {
    id: 'seed-task-5',
    title: 'Change Application Favicon',
    description: 'Replace the default Next.js SVG favicon with a custom ZenithTask icon.',
    priority: 'low',
    dueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    completed: false,
    order: 1,
    createdAt: new Date().toISOString()
  }
];

export function useTasks() {
  const [tasks, dispatch] = useReducer(taskReducer, []);
  const [isLoaded, setIsLoaded] = useState(false);
  const isMounted = useRef(false);

  // Rehydrate from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('tasks');
      if (stored && JSON.parse(stored).length > 0) {
        dispatch({ type: 'SET_TASKS', payload: JSON.parse(stored) });
      } else {
        // If there's no stored tasks data, seed with default tasks
        dispatch({ type: 'SET_TASKS', payload: SEED_TASKS });
        localStorage.setItem('tasks', JSON.stringify(SEED_TASKS));
      }
    } catch (error) {
      console.warn('Error rehydrating tasks from localStorage:', error);
      dispatch({ type: 'SET_TASKS', payload: SEED_TASKS });
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save to localStorage when tasks state changes (only after mounting)
  useEffect(() => {
    if (isMounted.current) {
      try {
        localStorage.setItem('tasks', JSON.stringify(tasks));
      } catch (error) {
        console.warn('Error saving tasks to localStorage:', error);
      }
    } else {
      isMounted.current = true;
    }
  }, [tasks]);

  const addTask = useCallback((task: Omit<Task, 'id' | 'createdAt' | 'order' | 'completed'>) => {
    dispatch({ type: 'ADD_TASK', payload: task });
  }, []);

  const updateTask = useCallback((task: Task) => {
    dispatch({ type: 'UPDATE_TASK', payload: task });
  }, []);

  const deleteTask = useCallback((id: string) => {
    dispatch({ type: 'DELETE_TASK', payload: id });
  }, []);

  const reorderTasks = useCallback(
    (
      source: { droppableId: string; index: number },
      destination: { droppableId: string; index: number }
    ) => {
      dispatch({ type: 'REORDER_TASKS', payload: { source, destination } });
    },
    []
  );

  return {
    tasks,
    isLoaded,
    addTask,
    updateTask,
    deleteTask,
    reorderTasks,
  };
}
