import { appSchema, tableSchema } from '@nozbe/watermelondb';

/**
 * WatermelonDB Schema for TaskPulse
 * Defines the database structure for offline-first data storage
 */

export const schema = appSchema({
  version: 1,
  tables: [
    // Lists table
    tableSchema({
      name: 'lists',
      columns: [
        { name: 'name', type: 'string' },
        { name: 'icon', type: 'string' },
        { name: 'color', type: 'string' },
        { name: 'order', type: 'number' },
        { name: 'is_default', type: 'boolean' },
        { name: 'created_at', type: 'number' },
        { name: 'updated_at', type: 'number' },
      ],
    }),

    // Tasks table
    tableSchema({
      name: 'tasks',
      columns: [
        { name: 'list_id', type: 'string', isIndexed: true },
        { name: 'title', type: 'string' },
        { name: 'notes', type: 'string', isOptional: true },
        { name: 'priority', type: 'number' },
        { name: 'is_completed', type: 'boolean', isIndexed: true },
        { name: 'is_flagged', type: 'boolean' },
        { name: 'due_date', type: 'number', isOptional: true, isIndexed: true },
        { name: 'reminder_date', type: 'number', isOptional: true },
        { name: 'repeat_interval', type: 'string', isOptional: true },
        { name: 'tags', type: 'string' }, // JSON array
        { name: 'attachments', type: 'string' }, // JSON array
        { name: 'order', type: 'number' },
        { name: 'completed_at', type: 'number', isOptional: true },
        { name: 'created_at', type: 'number', isIndexed: true },
        { name: 'updated_at', type: 'number' },
      ],
    }),

    // Subtasks table
    tableSchema({
      name: 'subtasks',
      columns: [
        { name: 'task_id', type: 'string', isIndexed: true },
        { name: 'title', type: 'string' },
        { name: 'is_completed', type: 'boolean' },
        { name: 'order', type: 'number' },
        { name: 'created_at', type: 'number' },
        { name: 'updated_at', type: 'number' },
      ],
    }),

    // Tags table
    tableSchema({
      name: 'tags',
      columns: [
        { name: 'name', type: 'string', isIndexed: true },
        { name: 'color', type: 'string' },
        { name: 'created_at', type: 'number' },
      ],
    }),

    // Settings table (singleton)
    tableSchema({
      name: 'settings',
      columns: [
        { name: 'theme', type: 'string' },
        { name: 'accent_color', type: 'string' },
        { name: 'default_list', type: 'string', isOptional: true },
        { name: 'sort_by', type: 'string' },
        { name: 'notifications_enabled', type: 'boolean' },
        { name: 'haptic_enabled', type: 'boolean' },
        { name: 'sound_enabled', type: 'boolean' },
        { name: 'badge_count', type: 'boolean' },
        { name: 'first_launch', type: 'boolean' },
        { name: 'premium_unlocked', type: 'boolean' },
        { name: 'version', type: 'string' },
      ],
    }),
  ],
});

export default schema;
