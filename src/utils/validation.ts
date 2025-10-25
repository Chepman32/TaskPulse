/**
 * Validation utility functions
 */

/**
 * Validate task title
 */
export function validateTaskTitle(title: string): { valid: boolean; error?: string } {
  if (!title || title.trim().length === 0) {
    return { valid: false, error: 'Task title cannot be empty' };
  }
  if (title.length > 500) {
    return { valid: false, error: 'Task title is too long (max 500 characters)' };
  }
  return { valid: true };
}

/**
 * Validate list name
 */
export function validateListName(name: string): { valid: boolean; error?: string } {
  if (!name || name.trim().length === 0) {
    return { valid: false, error: 'List name cannot be empty' };
  }
  if (name.length > 100) {
    return { valid: false, error: 'List name is too long (max 100 characters)' };
  }
  return { valid: true };
}

/**
 * Validate tag name
 */
export function validateTagName(name: string): { valid: boolean; error?: string } {
  if (!name || name.trim().length === 0) {
    return { valid: false, error: 'Tag name cannot be empty' };
  }
  if (name.length > 50) {
    return { valid: false, error: 'Tag name is too long (max 50 characters)' };
  }
  return { valid: true };
}

/**
 * Validate reminder date
 */
export function validateReminderDate(
  reminderDate: number | null,
  dueDate: number | null
): { valid: boolean; error?: string } {
  if (!reminderDate) return { valid: true };

  const now = Date.now();
  if (reminderDate < now) {
    return { valid: false, error: 'Reminder date cannot be in the past' };
  }

  if (dueDate && reminderDate > dueDate) {
    return { valid: false, error: 'Reminder cannot be after due date' };
  }

  return { valid: true };
}

/**
 * Validate color hex code
 */
export function validateHexColor(color: string): { valid: boolean; error?: string } {
  const hexRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
  if (!hexRegex.test(color)) {
    return { valid: false, error: 'Invalid color format' };
  }
  return { valid: true };
}

/**
 * Sanitize string for display
 */
export function sanitizeString(str: string): string {
  return str.trim().replace(/\s+/g, ' ');
}

export default {
  validateTaskTitle,
  validateListName,
  validateTagName,
  validateReminderDate,
  validateHexColor,
  sanitizeString,
};
