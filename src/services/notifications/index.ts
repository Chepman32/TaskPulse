import PushNotification from 'react-native-push-notification';
import { Platform } from 'react-native';
import type { Task } from '@types/index';

/**
 * Notification Service
 * Handles local notifications for task reminders
 */

class NotificationService {
  private initialized: boolean = false;

  /**
   * Initialize notification service
   */
  initialize(): void {
    if (this.initialized) return;

    PushNotification.configure({
      onNotification: (notification) => {
        console.log('Notification received:', notification);
        // Handle notification tap
        if (notification.userInteraction) {
          // Navigate to task detail
          const taskId = notification.data?.taskId;
          if (taskId) {
            // Navigation will be handled by the app
          }
        }
      },
      permissions: {
        alert: true,
        badge: true,
        sound: true,
      },
      popInitialNotification: true,
      requestPermissions: Platform.OS === 'ios',
    });

    // Create notification channel for Android
    if (Platform.OS === 'android') {
      PushNotification.createChannel(
        {
          channelId: 'task-reminders',
          channelName: 'Task Reminders',
          channelDescription: 'Notifications for task reminders',
          playSound: true,
          soundName: 'default',
          importance: 4,
          vibrate: true,
        },
        (created) => console.log(`Channel created: ${created}`)
      );
    }

    this.initialized = true;
  }

  /**
   * Schedule a notification for a task
   */
  scheduleTaskReminder(task: Task): void {
    if (!task.reminderDate) return;

    const reminderDate = new Date(task.reminderDate);
    const now = new Date();

    // Don't schedule past reminders
    if (reminderDate <= now) return;

    PushNotification.localNotificationSchedule({
      id: task.id,
      channelId: 'task-reminders',
      title: '📋 Task Reminder',
      message: task.title,
      date: reminderDate,
      allowWhileIdle: true,
      data: { taskId: task.id },
      userInfo: { taskId: task.id }, // iOS
      soundName: 'default',
    });

    console.log(`Scheduled reminder for task: ${task.id} at ${reminderDate}`);
  }

  /**
   * Cancel a task reminder
   */
  cancelTaskReminder(taskId: string): void {
    PushNotification.cancelLocalNotification(taskId);
  }

  /**
   * Cancel all notifications
   */
  cancelAllNotifications(): void {
    PushNotification.cancelAllLocalNotifications();
  }

  /**
   * Update badge count
   */
  updateBadgeCount(count: number): void {
    PushNotification.setApplicationIconBadgeNumber(count);
  }

  /**
   * Request notification permissions
   */
  async requestPermissions(): Promise<boolean> {
    return new Promise((resolve) => {
      PushNotification.checkPermissions((permissions) => {
        if (permissions.alert) {
          resolve(true);
        } else {
          PushNotification.requestPermissions().then((perms) => {
            resolve(perms.alert);
          });
        }
      });
    });
  }

  /**
   * Check if notifications are enabled
   */
  async areNotificationsEnabled(): Promise<boolean> {
    return new Promise((resolve) => {
      PushNotification.checkPermissions((permissions) => {
        resolve(permissions.alert);
      });
    });
  }

  /**
   * Schedule recurring reminders for a task
   */
  scheduleRecurringReminder(task: Task): void {
    if (!task.repeatInterval || !task.reminderDate) return;

    // For recurring tasks, we'll schedule the next 10 occurrences
    const dates = this.generateRecurringDates(task.reminderDate, task.repeatInterval, 10);

    dates.forEach((date, index) => {
      PushNotification.localNotificationSchedule({
        id: `${task.id}-${index}`,
        channelId: 'task-reminders',
        title: '📋 Recurring Task',
        message: task.title,
        date,
        allowWhileIdle: true,
        data: { taskId: task.id },
        userInfo: { taskId: task.id },
        soundName: 'default',
      });
    });
  }

  /**
   * Generate recurring dates based on interval
   */
  private generateRecurringDates(startDate: number, interval: string, count: number): Date[] {
    const dates: Date[] = [];
    let currentDate = new Date(startDate);

    for (let i = 0; i < count; i++) {
      dates.push(new Date(currentDate));

      switch (interval) {
        case 'daily':
          currentDate.setDate(currentDate.getDate() + 1);
          break;
        case 'weekdays':
          do {
            currentDate.setDate(currentDate.getDate() + 1);
          } while (currentDate.getDay() === 0 || currentDate.getDay() === 6);
          break;
        case 'weekly':
          currentDate.setDate(currentDate.getDate() + 7);
          break;
        case 'biweekly':
          currentDate.setDate(currentDate.getDate() + 14);
          break;
        case 'monthly':
          currentDate.setMonth(currentDate.getMonth() + 1);
          break;
        case 'yearly':
          currentDate.setFullYear(currentDate.getFullYear() + 1);
          break;
      }
    }

    return dates;
  }
}

export const notificationService = new NotificationService();
export default notificationService;
