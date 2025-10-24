import { Model, Q } from '@nozbe/watermelondb';
import { field, relation, children, readonly, date, writer, json } from '@nozbe/watermelondb/decorators';
import type { Associations } from '@nozbe/watermelondb/Model';
import type { Priority } from '@types/index';

/**
 * Task Model
 * Represents an individual task/todo item
 */
export default class Task extends Model {
  static table = 'tasks';

  static associations: Associations = {
    lists: { type: 'belongs_to', key: 'list_id' },
    subtasks: { type: 'has_many', foreignKey: 'task_id' },
  };

  @field('list_id') listId!: string;
  @field('title') title!: string;
  @field('notes') notes!: string;
  @field('priority') priority!: Priority;
  @field('is_completed') isCompleted!: boolean;
  @field('is_flagged') isFlagged!: boolean;
  @field('due_date') dueDate!: number | null;
  @field('reminder_date') reminderDate!: number | null;
  @field('repeat_interval') repeatInterval!: string | null;
  @json('tags', json => json) tags!: string[];
  @json('attachments', json => json) attachments!: string[];
  @field('order') order!: number;
  @field('completed_at') completedAt!: number | null;
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;

  // Relations
  @relation('lists', 'list_id') list: any;
  @children('subtasks') subtasks: any;

  /**
   * Toggle task completion status
   */
  @writer async toggleComplete(): Promise<void> {
    await this.update(task => {
      task.isCompleted = !task.isCompleted;
      task.completedAt = task.isCompleted ? Date.now() : null;
    });
  }

  /**
   * Toggle flagged status
   */
  @writer async toggleFlag(): Promise<void> {
    await this.update(task => {
      task.isFlagged = !task.isFlagged;
    });
  }

  /**
   * Update task properties
   */
  @writer async updateTask(updates: {
    title?: string;
    notes?: string;
    priority?: Priority;
    dueDate?: number | null;
    reminderDate?: number | null;
    repeatInterval?: string | null;
    tags?: string[];
    isFlagged?: boolean;
  }): Promise<void> {
    await this.update(task => {
      if (updates.title !== undefined) task.title = updates.title;
      if (updates.notes !== undefined) task.notes = updates.notes;
      if (updates.priority !== undefined) task.priority = updates.priority;
      if (updates.dueDate !== undefined) task.dueDate = updates.dueDate;
      if (updates.reminderDate !== undefined) task.reminderDate = updates.reminderDate;
      if (updates.repeatInterval !== undefined) task.repeatInterval = updates.repeatInterval;
      if (updates.tags !== undefined) task.tags = updates.tags;
      if (updates.isFlagged !== undefined) task.isFlagged = updates.isFlagged;
    });
  }

  /**
   * Check if task is overdue
   */
  isOverdue(): boolean {
    if (!this.dueDate || this.isCompleted) return false;
    return this.dueDate < Date.now();
  }

  /**
   * Check if task is due today
   */
  isDueToday(): boolean {
    if (!this.dueDate) return false;
    const today = new Date();
    const dueDate = new Date(this.dueDate);
    return (
      today.getFullYear() === dueDate.getFullYear() &&
      today.getMonth() === dueDate.getMonth() &&
      today.getDate() === dueDate.getDate()
    );
  }

  /**
   * Get subtask count
   */
  async getSubtaskCount(): Promise<number> {
    return await this.subtasks.fetchCount();
  }

  /**
   * Get completed subtask count
   */
  async getCompletedSubtaskCount(): Promise<number> {
    return await this.subtasks.extend(Q.where('is_completed', true)).fetchCount();
  }

  /**
   * Delete task and all subtasks
   */
  @writer async deleteWithSubtasks(): Promise<void> {
    const subtasks = await this.subtasks.fetch();
    const batch = subtasks.map(subtask => subtask.prepareDestroyPermanently());
    batch.push(this.prepareDestroyPermanently());
    await this.database.batch(...batch);
  }

  /**
   * Duplicate task
   */
  @writer async duplicate(): Promise<Task> {
    const tasksCollection = this.database.get<Task>('tasks');
    const maxOrder = await tasksCollection
      .query(Q.where('list_id', this.listId))
      .fetch()
      .then(tasks => Math.max(...tasks.map(t => t.order), -1));

    const newTask = await tasksCollection.create(task => {
      task.listId = this.listId;
      task.title = `${this.title} (copy)`;
      task.notes = this.notes;
      task.priority = this.priority;
      task.isCompleted = false;
      task.isFlagged = this.isFlagged;
      task.dueDate = this.dueDate;
      task.reminderDate = this.reminderDate;
      task.repeatInterval = this.repeatInterval;
      task.tags = [...this.tags];
      task.attachments = [...this.attachments];
      task.order = maxOrder + 1;
      task.completedAt = null;
    });

    // Duplicate subtasks
    const subtasks = await this.subtasks.fetch();
    await this.database.write(async () => {
      const subtasksCollection = this.database.get('subtasks');
      for (const subtask of subtasks) {
        await subtasksCollection.create((newSubtask: any) => {
          newSubtask.taskId = newTask.id;
          newSubtask.title = subtask.title;
          newSubtask.isCompleted = false;
          newSubtask.order = subtask.order;
        });
      }
    });

    return newTask;
  }
}
