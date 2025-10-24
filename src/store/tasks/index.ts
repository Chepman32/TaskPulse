import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { Q } from '@nozbe/watermelondb';
import { database } from '@database/index';
import type { Task as TaskType, TaskFilter, Priority } from '@types/index';

/**
 * Tasks Store
 * Manages task state and operations
 */

interface TasksState {
  tasks: Map<string, TaskType[]>;
  selectedTask: TaskType | null;
  filter: TaskFilter;
  isLoading: boolean;
  error: string | null;

  // Actions
  fetchTasksForList: (listId: string) => Promise<void>;
  createTask: (task: Partial<TaskType>) => Promise<string>;
  updateTask: (id: string, updates: Partial<TaskType>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  toggleTaskComplete: (id: string) => Promise<void>;
  reorderTasks: (listId: string, fromIndex: number, toIndex: number) => Promise<void>;
  selectTask: (task: TaskType) => void;
  clearSelection: () => void;
  setFilter: (filter: TaskFilter) => void;
  getTaskById: (id: string) => TaskType | undefined;
}

export const useTasksStore = create<TasksState>()(
  immer((set, get) => ({
    tasks: new Map(),
    selectedTask: null,
    filter: 'all',
    isLoading: false,
    error: null,

    fetchTasksForList: async (listId: string) => {
      set((state) => {
        state.isLoading = true;
        state.error = null;
      });

      try {
        const tasksCollection = database.get('tasks');
        const tasks = await tasksCollection
          .query(Q.where('list_id', listId), Q.sortBy('order', Q.asc))
          .fetch();

        const tasksData: TaskType[] = tasks.map((task: any) => ({
          id: task.id,
          listId: task.listId,
          title: task.title,
          notes: task.notes || '',
          priority: task.priority,
          isCompleted: task.isCompleted,
          isFlagged: task.isFlagged,
          dueDate: task.dueDate,
          reminderDate: task.reminderDate,
          repeatInterval: task.repeatInterval,
          tags: task.tags || [],
          attachments: task.attachments || [],
          order: task.order,
          completedAt: task.completedAt,
          createdAt: task.createdAt.getTime(),
          updatedAt: task.updatedAt.getTime(),
        }));

        set((state) => {
          state.tasks.set(listId, tasksData);
          state.isLoading = false;
        });
      } catch (error) {
        set((state) => {
          state.error = 'Failed to fetch tasks';
          state.isLoading = false;
        });
        console.error('Error fetching tasks:', error);
      }
    },

    createTask: async (taskData: Partial<TaskType>) => {
      const tasksCollection = database.get('tasks');
      const listId = taskData.listId!;
      const listTasks = get().tasks.get(listId) || [];
      const maxOrder = listTasks.length > 0 ? Math.max(...listTasks.map((t) => t.order)) : -1;

      try {
        const newTask = await database.write(async () => {
          return await tasksCollection.create((task: any) => {
            task.listId = listId;
            task.title = taskData.title || 'New Task';
            task.notes = taskData.notes || '';
            task.priority = taskData.priority || 0;
            task.isCompleted = false;
            task.isFlagged = taskData.isFlagged || false;
            task.dueDate = taskData.dueDate || null;
            task.reminderDate = taskData.reminderDate || null;
            task.repeatInterval = taskData.repeatInterval || null;
            task.tags = taskData.tags || [];
            task.attachments = taskData.attachments || [];
            task.order = maxOrder + 1;
            task.completedAt = null;
          });
        });

        await get().fetchTasksForList(listId);
        return newTask.id;
      } catch (error) {
        console.error('Error creating task:', error);
        throw error;
      }
    },

    updateTask: async (id: string, updates: Partial<TaskType>) => {
      try {
        const tasksCollection = database.get('tasks');
        const task = await tasksCollection.find(id);

        await database.write(async () => {
          await task.update((t: any) => {
            if (updates.title !== undefined) t.title = updates.title;
            if (updates.notes !== undefined) t.notes = updates.notes;
            if (updates.priority !== undefined) t.priority = updates.priority;
            if (updates.dueDate !== undefined) t.dueDate = updates.dueDate;
            if (updates.reminderDate !== undefined) t.reminderDate = updates.reminderDate;
            if (updates.repeatInterval !== undefined) t.repeatInterval = updates.repeatInterval;
            if (updates.tags !== undefined) t.tags = updates.tags;
            if (updates.isFlagged !== undefined) t.isFlagged = updates.isFlagged;
          });
        });

        await get().fetchTasksForList((task as any).listId);
      } catch (error) {
        console.error('Error updating task:', error);
        throw error;
      }
    },

    deleteTask: async (id: string) => {
      try {
        const tasksCollection = database.get('tasks');
        const task = await tasksCollection.find(id);
        const listId = (task as any).listId;

        await database.write(async () => {
          await (task as any).deleteWithSubtasks();
        });

        await get().fetchTasksForList(listId);
      } catch (error) {
        console.error('Error deleting task:', error);
        throw error;
      }
    },

    toggleTaskComplete: async (id: string) => {
      try {
        const tasksCollection = database.get('tasks');
        const task = await tasksCollection.find(id);
        const listId = (task as any).listId;

        await database.write(async () => {
          await (task as any).toggleComplete();
        });

        await get().fetchTasksForList(listId);
      } catch (error) {
        console.error('Error toggling task:', error);
        throw error;
      }
    },

    reorderTasks: async (listId: string, fromIndex: number, toIndex: number) => {
      const tasks = [...(get().tasks.get(listId) || [])];
      const [movedTask] = tasks.splice(fromIndex, 1);
      tasks.splice(toIndex, 0, movedTask);

      try {
        await database.write(async () => {
          const tasksCollection = database.get('tasks');
          for (let i = 0; i < tasks.length; i++) {
            const task = await tasksCollection.find(tasks[i].id);
            await task.update((t: any) => {
              t.order = i;
            });
          }
        });

        await get().fetchTasksForList(listId);
      } catch (error) {
        console.error('Error reordering tasks:', error);
        throw error;
      }
    },

    selectTask: (task: TaskType) => {
      set((state) => {
        state.selectedTask = task;
      });
    },

    clearSelection: () => {
      set((state) => {
        state.selectedTask = null;
      });
    },

    setFilter: (filter: TaskFilter) => {
      set((state) => {
        state.filter = filter;
      });
    },

    getTaskById: (id: string) => {
      for (const tasks of get().tasks.values()) {
        const task = tasks.find((t) => t.id === id);
        if (task) return task;
      }
      return undefined;
    },
  }))
);

export default useTasksStore;
