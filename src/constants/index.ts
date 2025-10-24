/**
 * Constants Index
 * Central export for all app constants
 */

export * from './colors';
export * from './typography';
export * from './spacing';
export * from './animations';

export const APP_NAME = 'TaskPulse';
export const APP_VERSION = '1.0.0';
export const APP_BUILD = '1';

// Free tier limitations
export const FREE_LIST_LIMIT = 5;
export const FREE_TAG_LIMIT = 10;

// Premium features list
export const PREMIUM_FEATURES = [
  'unlimited_lists',
  'advanced_themes',
  'custom_icons',
  'location_reminders',
  'collaboration',
  'advanced_statistics',
  'smart_lists',
  'widgets',
] as const;

// Icon options for lists
export const LIST_ICONS = [
  'list',
  'briefcase',
  'cart',
  'home',
  'heart',
  'star',
  'bookmark',
  'calendar',
  'folder',
  'flag',
  'tag',
  'person',
];

export default {
  APP_NAME,
  APP_VERSION,
  APP_BUILD,
  FREE_LIST_LIMIT,
  FREE_TAG_LIMIT,
  PREMIUM_FEATURES,
  LIST_ICONS,
};
