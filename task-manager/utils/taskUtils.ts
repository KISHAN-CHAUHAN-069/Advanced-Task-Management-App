import { Task, FilterState } from '../types/task';
import { isToday, isThisWeek, isOverdue } from './dateUtils';

/**
 * Filters a task list based on search query and FilterState
 */
export const filterTasks = (
  tasks: Task[],
  searchQuery: string,
  filters: FilterState
): Task[] => {
  return tasks.filter((task) => {
    // 1. Search Query filter (title / description)
    const normalizedQuery = searchQuery.trim().toLowerCase();
    if (normalizedQuery) {
      const matchesTitle = task.title.toLowerCase().includes(normalizedQuery);
      const matchesDesc = task.description
        ? task.description.toLowerCase().includes(normalizedQuery)
        : false;
      if (!matchesTitle && !matchesDesc) {
        return false;
      }
    }

    // 2. Priority filter
    if (filters.priority !== 'all' && task.priority !== filters.priority) {
      return false;
    }

    // 3. Status filter
    if (filters.status !== 'all') {
      const isCompleted = filters.status === 'completed';
      if (task.completed !== isCompleted) {
        return false;
      }
    }

    // 4. Due Date Range filter
    if (filters.dueDateRange !== 'all') {
      if (filters.dueDateRange === 'today') {
        if (!isToday(task.dueDate)) return false;
      } else if (filters.dueDateRange === 'week') {
        if (!isThisWeek(task.dueDate)) return false;
      } else if (filters.dueDateRange === 'overdue') {
        if (!isOverdue(task.dueDate, task.completed)) return false;
      }
    }

    return true;
  });
};

/**
 * Sorts tasks by their order field ascending
 */
export const sortTasksByOrder = (tasks: Task[]): Task[] => {
  return [...tasks].sort((a, b) => a.order - b.order);
};
