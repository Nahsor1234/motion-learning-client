import { MD3LightTheme, MD3DarkTheme } from 'react-native-paper';

// Moss Green seed color: #4A7C1E
// Generated using Material 3 Color Scheme from seed

export const lightColors = {
  ...MD3LightTheme.colors,
  // Primary - Moss Green
  primary: '#4A7C1E',
  onPrimary: '#FFFFFF',
  primaryContainer: '#D4F5A0',
  onPrimaryContainer: '#1A2E00',

  // Secondary
  secondary: '#5A7C3E',
  onSecondary: '#FFFFFF',
  secondaryContainer: '#DCE8D0',
  onSecondaryContainer: '#182E0A',

  // Tertiary - Teal accent
  tertiary: '#3E6B7C',
  onTertiary: '#FFFFFF',
  tertiaryContainer: '#D0E8F0',
  onTertiaryContainer: '#00212E',

  // Error
  error: '#BA1A1A',
  onError: '#FFFFFF',
  errorContainer: '#FFDAD6',
  onErrorContainer: '#93000A',

  // Background & Surface
  background: '#FDFDF8',
  onBackground: '#1C1E1A',
  surface: '#FFFFFF',
  onSurface: '#1C1E1A',
  surfaceVariant: '#F5F5F0',
  onSurfaceVariant: '#4A4C47',
  surfaceContainer: '#F5F5F0',
  surfaceContainerHigh: '#EAEAE5',
  surfaceContainerHighest: '#E0E0DB',

  // Outline
  outline: '#858580',
  outlineVariant: '#D0D0CB',

  // Custom semantic colors
  success: '#2E7D32',
  onSuccess: '#FFFFFF',
  warning: '#F57F17',
  onWarning: '#1C1E1A',
  info: '#0277BD',
  onInfo: '#FFFFFF',

  // Test type colors
  testAits: '#4A7C1E',      // Moss green
  testPyq: '#3E6B7C',       // Teal
  testPractice: '#5A7C3E',  // Light moss
  testMock: '#7C6A1E',      // Gold/amber
};

export const darkColors = {
  ...MD3DarkTheme.colors,
  // Primary - Moss Green (lighter for dark mode)
  primary: '#8FD93A',
  onPrimary: '#1C1E1A',
  primaryContainer: '#364D0D',
  onPrimaryContainer: '#E8F7C0',

  // Secondary
  secondary: '#B8D99A',
  onSecondary: '#1C1E1A',
  secondaryContainer: '#40562A',
  onSecondaryContainer: '#DCE8D0',

  // Tertiary
  tertiary: '#A0D0E8',
  onTertiary: '#1C1E1A',
  tertiaryContainer: '#253B47',
  onTertiaryContainer: '#D0E8F0',

  // Error
  error: '#FFB4AB',
  onError: '#690005',
  errorContainer: '#93000A',
  onErrorContainer: '#FFDAD6',

  // Background & Surface
  background: '#1C1E1A',
  onBackground: '#F0F0EB',
  surface: '#282A25',
  onSurface: '#F0F0EB',
  surfaceVariant: '#2E302B',
  onSurfaceVariant: '#C0C0BB',
  surfaceContainer: '#2E302B',
  surfaceContainerHigh: '#383A35',
  surfaceContainerHighest: '#42443F',

  // Outline
  outline: '#A0A09B',
  outlineVariant: '#4A4C47',

  // Custom semantic colors
  success: '#81C784',
  onSuccess: '#1C1E1A',
  warning: '#FFB300',
  onWarning: '#1C1E1A',
  info: '#64B5F6',
  onInfo: '#1C1E1A',

  // Test type colors (adjusted for dark)
  testAits: '#8FD93A',
  testPyq: '#A0D0E8',
  testPractice: '#B8D99A',
  testMock: '#E8D08A',
};

// Spacing scale (4px base)
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
  huge: 64,
  massive: 96,
};

// Border radius scale
export const radius = {
  sm: 8,
  md: 12,
  lg: 20,
  xl: 28,
  full: 9999,
};

// Typography scale (ratio 1.25 from 16sp base)
export const typography = {
  displayLarge: { fontSize: 48, lineHeight: 58, fontWeight: '700' as const },
  displayMedium: { fontSize: 38, lineHeight: 46, fontWeight: '700' as const },
  displaySmall: { fontSize: 30, lineHeight: 38, fontWeight: '600' as const },
  headlineLarge: { fontSize: 24, lineHeight: 30, fontWeight: '600' as const },
  headlineMedium: { fontSize: 20, lineHeight: 28, fontWeight: '600' as const },
  headlineSmall: { fontSize: 18, lineHeight: 24, fontWeight: '600' as const },
  titleLarge: { fontSize: 16, lineHeight: 24, fontWeight: '600' as const },
  titleMedium: { fontSize: 14, lineHeight: 20, fontWeight: '500' as const },
  titleSmall: { fontSize: 12, lineHeight: 16, fontWeight: '500' as const },
  bodyLarge: { fontSize: 16, lineHeight: 24, fontWeight: '400' as const },
  bodyMedium: { fontSize: 14, lineHeight: 20, fontWeight: '400' as const },
  bodySmall: { fontSize: 12, lineHeight: 16, fontWeight: '400' as const },
  labelLarge: { fontSize: 14, lineHeight: 20, fontWeight: '500' as const },
  labelMedium: { fontSize: 12, lineHeight: 16, fontWeight: '500' as const },
  labelSmall: { fontSize: 10, lineHeight: 14, fontWeight: '500' as const },
};

// Elevation shadows
export const elevation = {
  level0: { shadowOpacity: 0, shadowRadius: 0, shadowOffset: { width: 0, height: 0 }, elevation: 0 },
  level1: { shadowOpacity: 0.08, shadowRadius: 4, shadowOffset: { width: 0, height: 1 }, elevation: 1 },
  level2: { shadowOpacity: 0.1, shadowRadius: 8, shadowOffset: { width: 0, height: 3 }, elevation: 2 },
  level3: { shadowOpacity: 0.12, shadowRadius: 12, shadowOffset: { width: 0, height: 6 }, elevation: 3 },
  level4: { shadowOpacity: 0.14, shadowRadius: 16, shadowOffset: { width: 0, height: 8 }, elevation: 4 },
  level5: { shadowOpacity: 0.16, shadowRadius: 24, shadowOffset: { width: 0, height: 12 }, elevation: 5 },
};

// Animation durations
export const motion = {
  fast: 150,
  base: 250,
  slow: 350,
  easing: {
    enter: 'cubic-bezier(0.22, 1, 0.36, 1)',
    exit: 'cubic-bezier(0.4, 0, 1, 1)',
  },
};

// Touch target minimum
export const touchTarget = {
  minHeight: 48,
  minWidth: 48,
  comfortableHeight: 56,
  comfortableWidth: 56,
};