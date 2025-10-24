import { Database } from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';
import schema from './schemas';
import models from './models';

/**
 * Database initialization for TaskPulse
 * Creates and configures WatermelonDB instance
 */

const adapter = new SQLiteAdapter({
  schema,
  // Optional: Use JSI for better performance (iOS only)
  jsi: true,
  // Optional: Database migrations will go here
  // migrations,
});

export const database = new Database({
  adapter,
  modelClasses: models,
});

/**
 * Initialize default data (first launch)
 */
export async function initializeDefaultData(): Promise<void> {
  const listsCollection = database.get('lists');
  const settingsCollection = database.get('settings');

  await database.write(async () => {
    // Check if settings exist (indicates first launch)
    const existingSettings = await settingsCollection.query().fetch();
    if (existingSettings.length === 0) {
      // Create default settings
      await settingsCollection.create((settings: any) => {
        settings.theme = 'auto';
        settings.accentColor = '#007AFF';
        settings.sortBy = 'manual';
        settings.notificationsEnabled = true;
        settings.hapticEnabled = true;
        settings.soundEnabled = true;
        settings.badgeCount = true;
        settings.firstLaunch = true;
        settings.premiumUnlocked = false;
        settings.version = '1.0.0';
      });

      // Create default lists
      const defaultLists = [
        { name: 'Personal', icon: 'person', color: '#007AFF', order: 0, isDefault: true },
        { name: 'Work', icon: 'briefcase', color: '#FF9500', order: 1, isDefault: false },
        { name: 'Shopping', icon: 'cart', color: '#34C759', order: 2, isDefault: false },
      ];

      for (const listData of defaultLists) {
        await listsCollection.create((list: any) => {
          list.name = listData.name;
          list.icon = listData.icon;
          list.color = listData.color;
          list.order = listData.order;
          list.isDefault = listData.isDefault;
        });
      }
    }
  });
}

/**
 * Reset database (delete all data)
 * WARNING: This cannot be undone
 */
export async function resetDatabase(): Promise<void> {
  await database.write(async () => {
    await database.unsafeResetDatabase();
  });
  await initializeDefaultData();
}

/**
 * Get database instance
 */
export function getDatabase(): Database {
  return database;
}

export default database;
