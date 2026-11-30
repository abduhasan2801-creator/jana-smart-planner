export type Priority = 'high' | 'medium' | 'low';

export type Category = 'work' | 'study' | 'personal' | 'health' | 'other';

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  category: Category;
  dueDate?: string; // YYYY-MM-DD
  dueTime?: string; // HH:mm
  estimatedMinutes?: number;
  completed: boolean;
  completedAt?: string;
  createdAt: string;
  order: number;
}

export type Language = 'ar' | 'tr';

export type Theme = 'light' | 'dark';

export type NavigationTab = 'dashboard' | 'tasks' | 'ai' | 'analytics' | 'settings';

export type FilterType = 'all' | 'active' | 'completed' | 'high_priority';

export type SortType = 'default' | 'priority' | 'time' | 'title';

export interface AITaskSuggestion {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  category: Category;
  dueTime?: string;
  estimatedMinutes?: number;
  selected: boolean;
}

export interface AIResponseData {
  tasks: Array<{
    title: string;
    description?: string;
    priority: Priority;
    category?: string;
    dueTime?: string;
    estimatedMinutes?: number;
  }>;
  productivityAdvice: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}
