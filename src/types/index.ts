/**
 * Core type definitions for TaskPulse
 */

// Priority levels
export type Priority = 0 | 1 | 2 | 3; // None, Low, Medium, High

// Theme modes
export type ThemeMode = 'light' | 'dark' | 'auto';

// Sort options
export type SortBy = 'manual' | 'dueDate' | 'priority' | 'alphabetical' | 'createdDate';

// Task filter types
export type TaskFilter = 'all' | 'active' | 'completed' | 'today' | 'scheduled' | 'flagged';

// Repeat interval patterns
export type RepeatInterval =
  | 'never'
  | 'daily'
  | 'weekdays'
  | 'weekly'
  | 'biweekly'
  | 'monthly'
  | 'yearly'
  | string; // Custom patterns

// List interface
export interface List {
  id: string;
  name: string;
  icon: string;
  color: string;
  order: number;
  isDefault: boolean;
  createdAt: number;
  updatedAt: number;
}

// Task interface
export interface Task {
  id: string;
  listId: string;
  title: string;
  notes: string;
  priority: Priority;
  isCompleted: boolean;
  isFlagged: boolean;
  dueDate: number | null;
  reminderDate: number | null;
  repeatInterval: RepeatInterval | null;
  tags: string[];
  attachments: string[];
  order: number;
  completedAt: number | null;
  createdAt: number;
  updatedAt: number;
}

// Subtask interface
export interface Subtask {
  id: string;
  taskId: string;
  title: string;
  isCompleted: boolean;
  order: number;
  createdAt: number;
  updatedAt: number;
}

// Tag interface
export interface Tag {
  id: string;
  name: string;
  color: string;
  createdAt: number;
}

// Settings interface
export interface Settings {
  id: string;
  theme: ThemeMode;
  accentColor: string;
  defaultList: string;
  sortBy: SortBy;
  notificationsEnabled: boolean;
  hapticEnabled: boolean;
  soundEnabled: boolean;
  badgeCount: boolean;
  firstLaunch: boolean;
  premiumUnlocked: boolean;
  version: string;
}

// Theme configuration
export interface ThemeColors {
  // Backgrounds
  background: string;
  backgroundSecondary: string;
  backgroundTertiary: string;

  // Surfaces
  surface: string;
  surfaceElevated: string;

  // Text
  textPrimary: string;
  textSecondary: string;
  textTertiary: string;
  textDisabled: string;

  // Accents
  primary: string;
  success: string;
  warning: string;
  error: string;

  // Priority
  priorityNone: string;
  priorityLow: string;
  priorityMedium: string;
  priorityHigh: string;

  // List colors
  red: string;
  orange: string;
  yellow: string;
  green: string;
  mint: string;
  teal: string;
  cyan: string;
  blue: string;
  indigo: string;
  purple: string;
  pink: string;
  brown: string;

  // System
  separator: string;
  separatorOpaque: string;
  overlay: string;
  shadow: string;
}

export interface ThemeConfig {
  mode: ThemeMode;
  colors: ThemeColors;
}

// Navigation types
export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Home: undefined;
  ListDetail: { listId: string };
  TaskDetail: { taskId?: string; listId?: string };
  Settings: undefined;
  Search: undefined;
  Premium: undefined;
};

// Gesture types
export interface GestureConfig {
  enabled: boolean;
  threshold?: number;
  velocity?: number;
  direction?: 'horizontal' | 'vertical' | 'up' | 'down' | 'left' | 'right';
}

// Animation types
export interface AnimationConfig {
  duration: number;
  easing?: 'linear' | 'easeIn' | 'easeOut' | 'easeInOut' | 'spring';
  delay?: number;
  damping?: number;
  stiffness?: number;
  mass?: number;
}

// Error types
export interface AppError {
  code: string;
  message: string;
  details?: any;
}

// Export/Import types
export interface ExportData {
  version: string;
  exportDate: string;
  lists: List[];
  tasks: Task[];
  subtasks: Subtask[];
  tags: Tag[];
}

// Statistics types
export interface Statistics {
  totalTasks: number;
  completedTasks: number;
  activeTasks: number;
  overdueT tasks: number;
  completionRate: number;
  streak: number;
  bestStreak: number;
  tasksByList: Record<string, number>;
  tasksByPriority: Record<Priority, number>;
  completionsByDay: Record<string, number>;
}

// Premium feature types
export type PremiumFeature =
  | 'unlimited_lists'
  | 'advanced_themes'
  | 'custom_icons'
  | 'location_reminders'
  | 'collaboration'
  | 'advanced_statistics'
  | 'smart_lists'
  | 'widgets';

export interface PremiumStatus {
  isUnlocked: boolean;
  purchaseDate?: number;
  features: PremiumFeature[];
}
