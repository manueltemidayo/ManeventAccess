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
  low: "0 1px 2px rgba(20, 45, 75, 0.06)",
  medium: "0 6px 18px rgba(20, 45, 75, 0.10)",
  high: "0 18px 42px rgba(20, 45, 75, 0.16)",
} as const;

/**
 * One sans-serif stack for the whole app. It uses fonts already installed on
 * common devices, so no web font download is needed.
 */
export const fontFamilies = {
  sans: 'Arial, Helvetica, "Segoe UI", Roboto, sans-serif',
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
  primary: "#007568",
  primaryDark: "#00594F",
  primarySoft: "#E7F5F2",
  secondary: "#35D9CF",
  secondarySoft: "#E9FCFA",
  navy: "#142D4B",
  aqua: "#35D9CF",
  success: "#15966A",
  warning: "#B45309",
  error: "#DC5252",
  info: "#2563EB",
  pageBackground: "#F5F7FA",
  paper: "#FFFFFF",
  inputBackground: "#F1F3F6",
  border: "#E5EAF0",
  textPrimary: "#142D4B",
  textSecondary: "#64748B",
} as const;
