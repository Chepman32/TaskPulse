import { Model } from '@nozbe/watermelondb';
import { field, relation, readonly, date, writer } from '@nozbe/watermelondb/decorators';
import type { Associations } from '@nozbe/watermelondb/Model';

/**
 * Subtask Model
 * Represents a subtask/checklist item within a task
 */
export default class Subtask extends Model {
  static table = 'subtasks';

  static associations: Associations = {
    tasks: { type: 'belongs_to', key: 'task_id' },
  };

  @field('task_id') taskId!: string;
  @field('title') title!: string;
  @field('is_completed') isCompleted!: boolean;
  @field('order') order!: number;
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;

  // Relations
  @relation('tasks', 'task_id') task: any;

  /**
   * Toggle subtask completion
   */
  @writer async toggleComplete(): Promise<void> {
    await this.update(subtask => {
      subtask.isCompleted = !subtask.isCompleted;
    });
  }

  /**
   * Update subtask properties
   */
  @writer async updateSubtask(updates: {
    title?: string;
    order?: number;
  }): Promise<void> {
    await this.update(subtask => {
      if (updates.title !== undefined) subtask.title = updates.title;
      if (updates.order !== undefined) subtask.order = updates.order;
    });
  }
}
