import { StyleSheet } from 'react-native';
import colors from './colors';

// Spacing scale
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// Typography
export const typography = {
  heading1: {
    fontSize: 32,
    fontWeight: '700' as '700',
    color: colors.textPrimary,
  },
  heading2: {
    fontSize: 28,
    fontWeight: '600' as '600',
    color: colors.textPrimary,
  },
  heading3: {
    fontSize: 24,
    fontWeight: '600' as '600',
    color: colors.textPrimary,
  },
  heading4: {
    fontSize: 20,
    fontWeight: '600' as '600',
    color: colors.textPrimary,
  },
  bodyLarge: {
    fontSize: 18,
    fontWeight: '400' as '400',
    color: colors.textPrimary,
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as '400',
    color: colors.textPrimary,
  },
  bodySmall: {
    fontSize: 14,
    fontWeight: '400' as '400',
    color: colors.textSecondary,
  },
  caption: {
    fontSize: 12,
    fontWeight: '400' as '400',
    color: colors.textSecondary,
  },
  button: {
    fontSize: 16,
    fontWeight: '600' as '600',
    color: colors.textLight,
  },
};

// Common styles
export const commonStyles = StyleSheet.create({
  // Containers
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  screenContainer: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.md,
  },
  centeredContainer: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  // Cards
  card: {
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: spacing.md,
    marginVertical: spacing.sm,
    elevation: 2,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  
  // Buttons
  buttonPrimary: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonSecondary: {
    backgroundColor: colors.secondary,
    borderRadius: 8,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonOutline: {
    backgroundColor: 'transparent',
    borderColor: colors.primary,
    borderWidth: 2,
    borderRadius: 8,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    backgroundColor: colors.grayLight,
  },
  
  // Text
  buttonText: {
    ...typography.button,
  },
  buttonTextSecondary: {
    ...typography.button,
    color: colors.primary,
  },
  
  // Inputs
  input: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.grayLight,
    borderRadius: 8,
    padding: spacing.md,
    marginVertical: spacing.sm,
    fontSize: 16,
  },
  inputError: {
    borderColor: colors.error,
  },
  
  // Separators
  separator: {
    height: 1,
    backgroundColor: colors.grayLight,
    marginVertical: spacing.md,
  },
  
  // Icons
  iconSmall: {
    width: 20,
    height: 20,
  },
  iconMedium: {
    width: 24,
    height: 24,
  },
  iconLarge: {
    width: 32,
    height: 32,
  },
});

export default {
  colors,
  spacing,
  typography,
  commonStyles,
};