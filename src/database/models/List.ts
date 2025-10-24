import { Model, Q } from '@nozbe/watermelondb';
import { field, children, readonly, date, writer } from '@nozbe/watermelondb/decorators';
import type { Associations } from '@nozbe/watermelondb/Model';

/**
 * List Model
 * Represents a task list/collection
 */
export default class List extends Model {
  static table = 'lists';

  static associations: Associations = {
    tasks: { type: 'has_many', foreignKey: 'list_id' },
  };

  @field('name') name!: string;
  @field('icon') icon!: string;
  @field('color') color!: string;
  @field('order') order!: number;
  @field('is_default') isDefault!: boolean;
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;

  // Relations
  @children('tasks') tasks: any;

  /**
   * Get task count for this list
   */
  async getTaskCount(): Promise<number> {
    return await this.tasks.fetchCount();
  }

  /**
   * Get completed task count
   */
  async getCompletedTaskCount(): Promise<number> {
    return await this.tasks.extend(Q.where('is_completed', true)).fetchCount();
  }

  /**
   * Get active (incomplete) tasks
   */
  async getActiveTasks(): Promise<any[]> {
    return await this.tasks.extend(Q.where('is_completed', false), Q.sortBy('order', Q.asc)).fetch();
  }

  /**
   * Delete list and all associated tasks
   */
  @writer async deleteWithTasks(): Promise<void> {
    const tasks = await this.tasks.fetch();
    const batch = tasks.map(task => task.prepareDestroyPermanently());
    batch.push(this.prepareDestroyPermanently());
    await this.database.batch(...batch);
  }

  /**
   * Update list properties
   */
  @writer async updateList(updates: {
    name?: string;
    icon?: string;
    color?: string;
    order?: number;
  }): Promise<void> {
    await this.update(list => {
      if (updates.name !== undefined) list.name = updates.name;
      if (updates.icon !== undefined) list.icon = updates.icon;
      if (updates.color !== undefined) list.color = updates.color;
      if (updates.order !== undefined) list.order = updates.order;
    });
  }
}
