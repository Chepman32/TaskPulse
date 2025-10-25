import { useColorScheme } from 'react-native';
import { lightColors, darkColors } from '@constants/colors';
import type { ThemeMode } from '@types/index';

/**
 * Custom hook for theme management
 */

export function useTheme(themeMode: ThemeMode = 'auto') {
  const systemColorScheme = useColorScheme();

  const getColors = () => {
    if (themeMode === 'auto') {
      return systemColorScheme === 'dark' ? darkColors : lightColors;
    }
    return themeMode === 'dark' ? darkColors : lightColors;
  };

  const colors = getColors();
  const isDark = themeMode === 'auto' ? systemColorScheme === 'dark' : themeMode === 'dark';

  return {
    colors,
    isDark,
    isLight: !isDark,
  };
}

export default useTheme;
