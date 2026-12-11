import { MD3Theme } from 'react-native-paper';
import { lightColors, darkColors } from './colors';
import { spacing, radius, typography, elevation, motion, touchTarget } from './colors';

export const createTheme = (isDark: boolean): MD3Theme => {
  const colors = isDark ? darkColors : lightColors;

  return {
    version: 3,
    dark: isDark,
    colors,
    roundness: radius.md,
    animation: {
      scale: 1.0,
    },
    fonts: {
      displayLarge: { fontFamily: 'System', ...typography.displayLarge },
      displayMedium: { fontFamily: 'System', ...typography.displayMedium },
      displaySmall: { fontFamily: 'System', ...typography.displaySmall },
      headlineLarge: { fontFamily: 'System', ...typography.headlineLarge },
      headlineMedium: { fontFamily: 'System', ...typography.headlineMedium },
      headlineSmall: { fontFamily: 'System', ...typography.headlineSmall },
      titleLarge: { fontFamily: 'System', ...typography.titleLarge },
      titleMedium: { fontFamily: 'System', ...typography.titleMedium },
      titleSmall: { fontFamily: 'System', ...typography.titleSmall },
      bodyLarge: { fontFamily: 'System', ...typography.bodyLarge },
      bodyMedium: { fontFamily: 'System', ...typography.bodyMedium },
      bodySmall: { fontFamily: 'System', ...typography.bodySmall },
      labelLarge: { fontFamily: 'System', ...typography.labelLarge },
      labelMedium: { fontFamily: 'System', ...typography.labelMedium },
      labelSmall: { fontFamily: 'System', ...typography.labelSmall },
    },
  };
};

// Export tokens for direct use
export { spacing, radius, typography, elevation, motion, touchTarget, lightColors, darkColors };

// Theme context for components that need direct token access
export const themeTokens = {
  light: lightColors,
  dark: darkColors,
  spacing,
  radius,
  typography,
  elevation,
  motion,
  touchTarget,
};