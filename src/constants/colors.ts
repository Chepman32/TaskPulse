/**
 * Color System for TaskPulse
 * Comprehensive color palette for light and dark modes
 */

export const lightColors = {
  // Backgrounds
  background: '#FFFFFF',
  backgroundSecondary: '#F5F5F7',
  backgroundTertiary: '#EFEFF0',

  // Surfaces
  surface: '#FFFFFF',
  surfaceElevated: '#FAFAFA',

  // Text
  textPrimary: '#000000',
  textSecondary: '#3C3C43',
  textTertiary: '#A1A1A6',
  textDisabled: '#D1D1D6',

  // Accents
  primary: '#007AFF',
  success: '#34C759',
  warning: '#FF9500',
  error: '#FF3B30',

  // Priority Colors
  priorityNone: '#A1A1A6',
  priorityLow: '#007AFF',
  priorityMedium: '#FF9500',
  priorityHigh: '#FF3B30',

  // List Colors (12 options)
  red: '#FF3B30',
  orange: '#FF9500',
  yellow: '#FFCC00',
  green: '#34C759',
  mint: '#00C7BE',
  teal: '#30B0C7',
  cyan: '#32ADE6',
  blue: '#007AFF',
  indigo: '#5856D6',
  purple: '#AF52DE',
  pink: '#FF2D55',
  brown: '#A2845E',

  // System
  separator: '#C6C6C8',
  separatorOpaque: 'rgba(60, 60, 67, 0.29)',
  overlay: 'rgba(0, 0, 0, 0.4)',
  shadow: 'rgba(0, 0, 0, 0.1)',
};

export const darkColors = {
  // Backgrounds
  background: '#000000',
  backgroundSecondary: '#1C1C1E',
  backgroundTertiary: '#2C2C2E',

  // Surfaces
  surface: '#1C1C1E',
  surfaceElevated: '#2C2C2E',

  // Text
  textPrimary: '#FFFFFF',
  textSecondary: '#EBEBF5',
  textTertiary: '#8E8E93',
  textDisabled: '#48484A',

  // Accents
  primary: '#0A84FF',
  success: '#30D158',
  warning: '#FF9F0A',
  error: '#FF453A',

  // Priority Colors
  priorityNone: '#8E8E93',
  priorityLow: '#0A84FF',
  priorityMedium: '#FF9F0A',
  priorityHigh: '#FF453A',

  // List Colors (adjusted for dark mode)
  red: '#FF453A',
  orange: '#FF9F0A',
  yellow: '#FFD60A',
  green: '#30D158',
  mint: '#63E6E2',
  teal: '#40CBE0',
  cyan: '#64D2FF',
  blue: '#0A84FF',
  indigo: '#5E5CE6',
  purple: '#BF5AF2',
  pink: '#FF375F',
  brown: '#AC8E68',

  // System
  separator: '#38383A',
  separatorOpaque: 'rgba(84, 84, 88, 0.65)',
  overlay: 'rgba(0, 0, 0, 0.6)',
  shadow: 'rgba(0, 0, 0, 0.5)',
};

export const listColorOptions = [
  { name: 'red', light: lightColors.red, dark: darkColors.red },
  { name: 'orange', light: lightColors.orange, dark: darkColors.orange },
  { name: 'yellow', light: lightColors.yellow, dark: darkColors.yellow },
  { name: 'green', light: lightColors.green, dark: darkColors.green },
  { name: 'mint', light: lightColors.mint, dark: darkColors.mint },
  { name: 'teal', light: lightColors.teal, dark: darkColors.teal },
  { name: 'cyan', light: lightColors.cyan, dark: darkColors.cyan },
  { name: 'blue', light: lightColors.blue, dark: darkColors.blue },
  { name: 'indigo', light: lightColors.indigo, dark: darkColors.indigo },
  { name: 'purple', light: lightColors.purple, dark: darkColors.purple },
  { name: 'pink', light: lightColors.pink, dark: darkColors.pink },
  { name: 'brown', light: lightColors.brown, dark: darkColors.brown },
];

export type ColorTheme = typeof lightColors;

export default { light: lightColors, dark: darkColors };
