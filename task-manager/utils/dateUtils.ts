/**
 * Formats an ISO date string to a human-readable string.
 * Example: '2026-06-28T00:00:00.000Z' -> 'Jun 28, 2026'
 */
export const formatDate = (dateString: string | null): string => {
  if (!dateString) return 'No due date';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return 'Invalid date';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

/**
 * Checks if a date is overdue (before today, and not completed)
 */
export const isOverdue = (dateString: string | null, completed: boolean): boolean => {
  if (!dateString || completed) return false;
  
  const dueDate = new Date(dateString);
  if (isNaN(dueDate.getTime())) return false;
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  dueDate.setHours(0, 0, 0, 0);
  
  return dueDate.getTime() < today.getTime();
};

/**
 * Checks if a date is today
 */
export const isToday = (dateString: string | null): boolean => {
  if (!dateString) return false;
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return false;
  
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
};

/**
 * Checks if a date is within the next 7 days (including today)
 */
export const isThisWeek = (dateString: string | null): boolean => {
  if (!dateString) return false;
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return false;
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const sevenDaysFromNow = new Date(today);
  sevenDaysFromNow.setDate(today.getDate() + 7);
  
  const targetDate = new Date(date);
  targetDate.setHours(0, 0, 0, 0);
  
  return targetDate >= today && targetDate <= sevenDaysFromNow;
};
