/**
 * Design tokens shared by the MUI theme and reusable components.
 *
 * Keeping raw values here means future brand changes only need to be made once.
 */

export const spacingUnit = 8;

export const radius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 999,
} as const;

export const elevation = {
  low: "0 1px 2px rgba(15, 23, 42, 0.06)",
  medium: "0 4px 14px rgba(15, 23, 42, 0.10)",
  high: "0 14px 34px rgba(15, 23, 42, 0.16)",
} as const;

export const fontWeights = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
} as const;

export const breakpointValues = {
  xs: 0,
  sm: 600,
  md: 900,
  lg: 1200,
  xl: 1536,
} as const;

export const brandColors = {
  primary: "#4F46E5",
  primaryDark: "#3730A3",
  primarySoft: "#EEF2FF",
  secondary: "#0F766E",
  secondarySoft: "#ECFDF5",
  success: "#15803D",
  warning: "#B45309",
  error: "#B91C1C",
  info: "#1D4ED8",
  pageBackground: "#F8FAFC",
  paper: "#FFFFFF",
  border: "#E2E8F0",
  textPrimary: "#0F172A",
  textSecondary: "#475569",
} as const;
