import RNFS from 'react-native-fs';
import Share from 'react-native-share';
import { database } from '@database/index';
import type { ExportData } from '@types/index';

/**
 * Backup Service
 * Handles data export and import
 */

class BackupService {
  /**
   * Export all data to JSON
   */
  async exportToJSON(): Promise<string> {
    try {
      const lists = await database.get('lists').query().fetch();
      const tasks = await database.get('tasks').query().fetch();
      const subtasks = await database.get('subtasks').query().fetch();
      const tags = await database.get('tags').query().fetch();

      const exportData: ExportData = {
        version: '1.0',
        exportDate: new Date().toISOString(),
        lists: lists.map((list: any) => ({
          id: list.id,
          name: list.name,
          icon: list.icon,
          color: list.color,
          order: list.order,
          isDefault: list.isDefault,
          createdAt: list.createdAt.getTime(),
          updatedAt: list.updatedAt.getTime(),
        })),
        tasks: tasks.map((task: any) => ({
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
        })),
        subtasks: subtasks.map((subtask: any) => ({
          id: subtask.id,
          taskId: subtask.taskId,
          title: subtask.title,
          isCompleted: subtask.isCompleted,
          order: subtask.order,
          createdAt: subtask.createdAt.getTime(),
          updatedAt: subtask.updatedAt.getTime(),
        })),
        tags: tags.map((tag: any) => ({
          id: tag.id,
          name: tag.name,
          color: tag.color,
          createdAt: tag.createdAt.getTime(),
        })),
      };

      const json = JSON.stringify(exportData, null, 2);
      const timestamp = new Date().getTime();
      const filename = `taskpulse_backup_${timestamp}.json`;
      const path = `${RNFS.DocumentDirectoryPath}/${filename}`;

      await RNFS.writeFile(path, json, 'utf8');
      return path;
    } catch (error) {
      console.error('Error exporting to JSON:', error);
      throw new Error('Failed to export data');
    }
  }

  /**
   * Export all data to CSV
   */
  async exportToCSV(): Promise<string> {
    try {
      const tasks = await database.get('tasks').query().fetch();
      const lists = await database.get('lists').query().fetch();
      const listsMap = new Map(lists.map((l: any) => [l.id, l.name]));

      const csvHeader = 'Title,List,Priority,Status,Due Date,Notes,Tags,Created\n';
      const csvRows = await Promise.all(
        tasks.map(async (task: any) => {
          const listName = listsMap.get(task.listId) || 'Unknown';
          const priority = ['None', 'Low', 'Medium', 'High'][task.priority] || 'None';
          const status = task.isCompleted ? 'Completed' : 'Active';
          const dueDate = task.dueDate ? new Date(task.dueDate).toLocaleDateString() : '';
          const notes = this.escapeCSV(task.notes || '');
          const tags = task.tags?.join(', ') || '';
          const created = new Date(task.createdAt).toLocaleDateString();

          return [
            this.escapeCSV(task.title),
            this.escapeCSV(listName),
            priority,
            status,
            dueDate,
            notes,
            tags,
            created,
          ].join(',');
        })
      );

      const csv = csvHeader + csvRows.join('\n');
      const timestamp = new Date().getTime();
      const filename = `taskpulse_export_${timestamp}.csv`;
      const path = `${RNFS.DocumentDirectoryPath}/${filename}`;

      await RNFS.writeFile(path, csv, 'utf8');
      return path;
    } catch (error) {
      console.error('Error exporting to CSV:', error);
      throw new Error('Failed to export data');
    }
  }

  /**
   * Import data from JSON
   */
  async importFromJSON(filePath: string): Promise<void> {
    try {
      const json = await RNFS.readFile(filePath, 'utf8');
      const data: ExportData = JSON.parse(json);

      if (data.version !== '1.0') {
        throw new Error('Unsupported backup version');
      }

      await database.write(async () => {
        // Import lists
        const listsCollection = database.get('lists');
        for (const listData of data.lists) {
          await listsCollection.create((list: any) => {
            Object.assign(list, {
              name: listData.name,
              icon: listData.icon,
              color: listData.color,
              order: listData.order,
              isDefault: listData.isDefault,
            });
          });
        }

        // Import tasks
        const tasksCollection = database.get('tasks');
        for (const taskData of data.tasks) {
          await tasksCollection.create((task: any) => {
            Object.assign(task, {
              listId: taskData.listId,
              title: taskData.title,
              notes: taskData.notes,
              priority: taskData.priority,
              isCompleted: taskData.isCompleted,
              isFlagged: taskData.isFlagged,
              dueDate: taskData.dueDate,
              reminderDate: taskData.reminderDate,
              repeatInterval: taskData.repeatInterval,
              tags: taskData.tags,
              attachments: taskData.attachments,
              order: taskData.order,
              completedAt: taskData.completedAt,
            });
          });
        }

        // Import subtasks
        const subtasksCollection = database.get('subtasks');
        for (const subtaskData of data.subtasks) {
          await subtasksCollection.create((subtask: any) => {
            Object.assign(subtask, {
              taskId: subtaskData.taskId,
              title: subtaskData.title,
              isCompleted: subtaskData.isCompleted,
              order: subtaskData.order,
            });
          });
        }

        // Import tags
        const tagsCollection = database.get('tags');
        for (const tagData of data.tags) {
          await tagsCollection.create((tag: any) => {
            Object.assign(tag, {
              name: tagData.name,
              color: tagData.color,
            });
          });
        }
      });
    } catch (error) {
      console.error('Error importing from JSON:', error);
      throw new Error('Failed to import data');
    }
  }

  /**
   * Share exported file
   */
  async shareFile(filePath: string): Promise<void> {
    try {
      await Share.open({
        url: `file://${filePath}`,
        type: filePath.endsWith('.json') ? 'application/json' : 'text/csv',
      });
    } catch (error) {
      console.error('Error sharing file:', error);
      throw new Error('Failed to share file');
    }
  }

  /**
   * Escape CSV special characters
   */
  private escapeCSV(value: string): string {
    if (value.includes(',') || value.includes('"') || value.includes('\n')) {
      return `"${value.replace(/"/g, '""')}"`;
    }
    return value;
  }
}

export const backupService = new BackupService();
export default backupService;
