import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { Q } from '@nozbe/watermelondb';
import { database } from '@database/index';
import type { List as ListType } from '@types/index';
import { v4 as uuidv4 } from 'uuid';

/**
 * Lists Store
 * Manages list state and operations
 */

interface ListsState {
  lists: ListType[];
  selectedListId: string | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  fetchLists: () => Promise<void>;
  createList: (list: Partial<ListType>) => Promise<string>;
  updateList: (id: string, updates: Partial<ListType>) => Promise<void>;
  deleteList: (id: string) => Promise<void>;
  reorderLists: (fromIndex: number, toIndex: number) => Promise<void>;
  selectList: (id: string) => void;
  clearSelection: () => void;
  getListById: (id: string) => ListType | undefined;
}

export const useListsStore = create<ListsState>()(
  immer((set, get) => ({
    lists: [],
    selectedListId: null,
    isLoading: false,
    error: null,

    fetchLists: async () => {
      set((state) => {
        state.isLoading = true;
        state.error = null;
      });

      try {
        const listsCollection = database.get('lists');
        const lists = await listsCollection.query(Q.sortBy('order', Q.asc)).fetch();

        const listsData: ListType[] = lists.map((list: any) => ({
          id: list.id,
          name: list.name,
          icon: list.icon,
          color: list.color,
          order: list.order,
          isDefault: list.isDefault,
          createdAt: list.createdAt.getTime(),
          updatedAt: list.updatedAt.getTime(),
        }));

        set((state) => {
          state.lists = listsData;
          state.isLoading = false;
        });
      } catch (error) {
        set((state) => {
          state.error = 'Failed to fetch lists';
          state.isLoading = false;
        });
        console.error('Error fetching lists:', error);
      }
    },

    createList: async (listData: Partial<ListType>) => {
      const listsCollection = database.get('lists');
      const lists = get().lists;
      const maxOrder = lists.length > 0 ? Math.max(...lists.map((l) => l.order)) : -1;

      try {
        const newList = await database.write(async () => {
          return await listsCollection.create((list: any) => {
            list.name = listData.name || 'New List';
            list.icon = listData.icon || 'list';
            list.color = listData.color || '#007AFF';
            list.order = maxOrder + 1;
            list.isDefault = false;
          });
        });

        await get().fetchLists();
        return newList.id;
      } catch (error) {
        console.error('Error creating list:', error);
        throw error;
      }
    },

    updateList: async (id: string, updates: Partial<ListType>) => {
      try {
        const listsCollection = database.get('lists');
        const list = await listsCollection.find(id);

        await database.write(async () => {
          await list.update((l: any) => {
            if (updates.name !== undefined) l.name = updates.name;
            if (updates.icon !== undefined) l.icon = updates.icon;
            if (updates.color !== undefined) l.color = updates.color;
            if (updates.order !== undefined) l.order = updates.order;
          });
        });

        await get().fetchLists();
      } catch (error) {
        console.error('Error updating list:', error);
        throw error;
      }
    },

    deleteList: async (id: string) => {
      try {
        const listsCollection = database.get('lists');
        const list = await listsCollection.find(id);

        // Prevent deleting default list
        if ((list as any).isDefault) {
          throw new Error('Cannot delete default list');
        }

        // Delete list and all associated tasks
        await database.write(async () => {
          await (list as any).deleteWithTasks();
        });

        await get().fetchLists();
      } catch (error) {
        console.error('Error deleting list:', error);
        throw error;
      }
    },

    reorderLists: async (fromIndex: number, toIndex: number) => {
      const lists = [...get().lists];
      const [movedList] = lists.splice(fromIndex, 1);
      lists.splice(toIndex, 0, movedList);

      // Update order for all affected lists
      try {
        await database.write(async () => {
          const listsCollection = database.get('lists');
          for (let i = 0; i < lists.length; i++) {
            const list = await listsCollection.find(lists[i].id);
            await list.update((l: any) => {
              l.order = i;
            });
          }
        });

        await get().fetchLists();
      } catch (error) {
        console.error('Error reordering lists:', error);
        throw error;
      }
    },

    selectList: (id: string) => {
      set((state) => {
        state.selectedListId = id;
      });
    },

    clearSelection: () => {
      set((state) => {
        state.selectedListId = null;
      });
    },

    getListById: (id: string) => {
      return get().lists.find((list) => list.id === id);
    },
  }))
);

export default useListsStore;
