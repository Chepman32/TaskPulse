import { format, formatDistance, isToday, isTomorrow, isYesterday, isPast } from 'date-fns';

/**
 * Date utility functions
 */

/**
 * Format date for display
 */
export function formatDate(timestamp: number | null, formatStr: string = 'MMM d, yyyy'): string {
  if (!timestamp) return '';
  return format(new Date(timestamp), formatStr);
}

/**
 * Format date with time
 */
export function formatDateTime(timestamp: number | null): string {
  if (!timestamp) return '';
  return format(new Date(timestamp), 'MMM d, yyyy h:mm a');
}

/**
 * Format time only
 */
export function formatTime(timestamp: number | null): string {
  if (!timestamp) return '';
  return format(new Date(timestamp), 'h:mm a');
}

/**
 * Format relative date (e.g., "2 hours ago")
 */
export function formatRelativeDate(timestamp: number | null): string {
  if (!timestamp) return '';
  return formatDistance(new Date(timestamp), new Date(), { addSuffix: true });
}

/**
 * Format date for task display
 */
export function formatTaskDate(timestamp: number | null): string {
  if (!timestamp) return '';

  const date = new Date(timestamp);

  if (isToday(date)) {
    return `Today at ${formatTime(timestamp)}`;
  } else if (isTomorrow(date)) {
    return `Tomorrow at ${formatTime(timestamp)}`;
  } else if (isYesterday(date)) {
    return `Yesterday at ${formatTime(timestamp)}`;
  } else {
    return formatDate(timestamp, 'MMM d');
  }
}

/**
 * Check if date is today
 */
export function isDateToday(timestamp: number | null): boolean {
  if (!timestamp) return false;
  return isToday(new Date(timestamp));
}

/**
 * Check if date is in the past
 */
export function isDatePast(timestamp: number | null): boolean {
  if (!timestamp) return false;
  return isPast(new Date(timestamp));
}

/**
 * Check if date is overdue (past and not today)
 */
export function isDateOverdue(timestamp: number | null): boolean {
  if (!timestamp) return false;
  const date = new Date(timestamp);
  return isPast(date) && !isToday(date);
}

/**
 * Get start of day timestamp
 */
export function getStartOfDay(timestamp?: number): number {
  const date = timestamp ? new Date(timestamp) : new Date();
  date.setHours(0, 0, 0, 0);
  return date.getTime();
}

/**
 * Get end of day timestamp
 */
export function getEndOfDay(timestamp?: number): number {
  const date = timestamp ? new Date(timestamp) : new Date();
  date.setHours(23, 59, 59, 999);
  return date.getTime();
}

/**
 * Add days to timestamp
 */
export function addDays(timestamp: number, days: number): number {
  const date = new Date(timestamp);
  date.setDate(date.getDate() + days);
  return date.getTime();
}

/**
 * Get quick date presets
 */
export function getQuickDates() {
  const now = new Date();

  return {
    today: getEndOfDay(),
    tomorrow: addDays(getEndOfDay(), 1),
    thisWeekend: (() => {
      const day = now.getDay();
      const daysUntilSaturday = day === 0 ? 6 : 6 - day;
      return addDays(getEndOfDay(), daysUntilSaturday);
    })(),
    nextWeek: addDays(getEndOfDay(), 7),
  };
}

export default {
  formatDate,
  formatDateTime,
  formatTime,
  formatRelativeDate,
  formatTaskDate,
  isDateToday,
  isDatePast,
  isDateOverdue,
  getStartOfDay,
  getEndOfDay,
  addDays,
  getQuickDates,
};
