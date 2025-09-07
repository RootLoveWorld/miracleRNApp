import { useState, useEffect } from 'react';
import { Appearance } from 'react-native';
import colors from '../theme/colors';

// Define theme types
export type ThemeMode = 'light' | 'dark' | 'system';
export type Theme = 'light' | 'dark';

// Define theme configuration
export interface ThemeConfig {
  mode: ThemeMode;
  theme: Theme;
}

// Default theme configuration
const DEFAULT_THEME_CONFIG: ThemeConfig = {
  mode: 'system',
  theme: 'light',
};

export const useTheme = () => {
  const [themeConfig, setThemeConfig] = useState<ThemeConfig>(DEFAULT_THEME_CONFIG);
  const [systemTheme, setSystemTheme] = useState<Theme>('light');

  // Get system theme
  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      setSystemTheme(colorScheme === 'dark' ? 'dark' : 'light');
    });

    // Set initial system theme
    const initialTheme = Appearance.getColorScheme();
    setSystemTheme(initialTheme === 'dark' ? 'dark' : 'light');

    return () => subscription.remove();
  }, []);

  // Apply theme based on configuration
  const currentTheme = themeConfig.mode === 'system' ? systemTheme : themeConfig.theme;

  // Get colors based on current theme
  const themeColors = {
    // Primary colors
    primary: colors.primary,
    primaryDark: colors.primaryDark,
    primaryLight: colors.primaryLight,
    
    // Secondary colors
    secondary: colors.secondary,
    secondaryDark: colors.secondaryDark,
    secondaryLight: colors.secondaryLight,
    
    // Accent colors
    accent: colors.accent,
    accentLight: colors.accentLight,
    
    // Status colors
    success: colors.success,
    warning: colors.warning,
    error: colors.error,
    
    // Background colors
    background: currentTheme === 'dark' ? '#121212' : colors.background,
    backgroundLight: currentTheme === 'dark' ? '#1E1E1E' : colors.backgroundLight,
    backgroundDark: currentTheme === 'dark' ? '#000000' : colors.backgroundDark,
    
    // Text colors
    textPrimary: currentTheme === 'dark' ? '#FFFFFF' : colors.textPrimary,
    textSecondary: currentTheme === 'dark' ? '#B0B0B0' : colors.textSecondary,
    textLight: colors.textLight,
    
    // Status colors
    streak: colors.streak,
    xp: colors.xp,
    level: colors.level,
    
    // Social colors
    facebook: colors.facebook,
    google: colors.google,
    apple: colors.apple,
    
    // Neutrals adjusted for theme
    white: currentTheme === 'dark' ? '#FFFFFF' : colors.white,
    black: currentTheme === 'dark' ? '#000000' : colors.black,
    gray: currentTheme === 'dark' ? '#757575' : colors.gray,
    grayLight: currentTheme === 'dark' ? '#424242' : colors.grayLight,
    grayDark: currentTheme === 'dark' ? '#B0B0B0' : colors.grayDark,
  };

  // Toggle theme mode
  const toggleThemeMode = (mode: ThemeMode) => {
    setThemeConfig(prev => ({ ...prev, mode }));
  };

  // Set specific theme
  const setTheme = (theme: Theme) => {
    setThemeConfig(prev => ({ ...prev, theme }));
  };

  return {
    theme: currentTheme,
    themeColors,
    themeMode: themeConfig.mode,
    toggleThemeMode,
    setTheme,
  };
};