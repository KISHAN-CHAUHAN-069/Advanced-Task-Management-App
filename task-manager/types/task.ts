export type Priority = 'high' | 'medium' | 'low';

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  dueDate: string | null;    // ISO string
  completed: boolean;
  order: number;
  createdAt: string;
}

export interface FilterState {
  priority: Priority | 'all';
  status: 'all' | 'completed' | 'pending';
  dueDateRange: 'all' | 'today' | 'week' | 'overdue';
}
