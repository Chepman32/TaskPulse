import { Model } from '@nozbe/watermelondb';
import { field, readonly, date, writer } from '@nozbe/watermelondb/decorators';

/**
 * Tag Model
 * Represents a tag that can be applied to tasks
 */
export default class Tag extends Model {
  static table = 'tags';

  @field('name') name!: string;
  @field('color') color!: string;
  @readonly @date('created_at') createdAt!: Date;

  /**
   * Update tag properties
   */
  @writer async updateTag(updates: {
    name?: string;
    color?: string;
  }): Promise<void> {
    await this.update(tag => {
      if (updates.name !== undefined) tag.name = updates.name;
      if (updates.color !== undefined) tag.color = updates.color;
    });
  }

  /**
   * Get tasks with this tag
   */
  async getTasksWithTag(): Promise<any[]> {
    const tasksCollection = this.database.get('tasks');
    const allTasks = await tasksCollection.query().fetch();
    return allTasks.filter(task => task.tags.includes(this.name));
  }

  /**
   * Get usage count (number of tasks using this tag)
   */
  async getUsageCount(): Promise<number> {
    const tasks = await this.getTasksWithTag();
    return tasks.length;
  }
}
