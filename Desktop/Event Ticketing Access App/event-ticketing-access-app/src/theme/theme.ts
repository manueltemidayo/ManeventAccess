import { createTheme, type ThemeOptions } from "@mui/material/styles";
import {
  brandColors,
  breakpointValues,
  elevation,
  fontWeights,
  radius,
  spacingUnit,
} from "./tokens";

/**
 * MUI expects exactly 25 shadow entries (index 0 through 24).
 * We map its elevation levels to three reusable brand shadows.
 */
const shadows = [
  "none",
  ...Array.from({ length: 3 }, () => elevation.low),
  ...Array.from({ length: 6 }, () => elevation.medium),
  ...Array.from({ length: 15 }, () => elevation.high),
] as ThemeOptions["shadows"];

/**
 * The single centralized MUI theme.
 *
 * We do not override typography.fontFamily, so MUI keeps its Roboto-tuned
 * letter-spacing. The Roboto font itself is loaded in the root layout.
 */
export const theme = createTheme({
  spacing: spacingUnit,
  breakpoints: {
    values: breakpointValues,
  },
  shadows,
  palette: {
    mode: "light",
    primary: {
      main: brandColors.primary,
      dark: brandColors.primaryDark,
      light: brandColors.primarySoft,
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: brandColors.secondary,
      light: brandColors.secondarySoft,
      contrastText: "#FFFFFF",
    },
    success: { main: brandColors.success },
    warning: { main: brandColors.warning },
    error: { main: brandColors.error },
    info: { main: brandColors.info },
    background: {
      default: brandColors.pageBackground,
      paper: brandColors.paper,
    },
    text: {
      primary: brandColors.textPrimary,
      secondary: brandColors.textSecondary,
    },
    divider: brandColors.border,
  },
  shape: {
    borderRadius: radius.md,
  },
  typography: {
    h1: {
      fontSize: "2.5rem",
      fontWeight: fontWeights.bold,
      lineHeight: 1.2,
      letterSpacing: "-0.02em",
    },
    h2: {
      fontSize: "2rem",
      fontWeight: fontWeights.bold,
      lineHeight: 1.25,
      letterSpacing: "-0.015em",
    },
    h3: {
      fontSize: "1.5rem",
      fontWeight: fontWeights.bold,
      lineHeight: 1.3,
    },
    h4: {
      fontSize: "1.25rem",
      fontWeight: fontWeights.semibold,
      lineHeight: 1.35,
    },
    h5: {
      fontSize: "1.125rem",
      fontWeight: fontWeights.semibold,
      lineHeight: 1.4,
    },
    h6: {
      fontSize: "1rem",
      fontWeight: fontWeights.semibold,
      lineHeight: 1.45,
    },
    subtitle1: {
      fontSize: "1rem",
      fontWeight: fontWeights.medium,
      lineHeight: 1.5,
    },
    subtitle2: {
      fontSize: "0.875rem",
      fontWeight: fontWeights.semibold,
      lineHeight: 1.5,
    },
    body1: {
      fontSize: "1rem",
      fontWeight: fontWeights.regular,
      lineHeight: 1.6,
    },
    body2: {
      fontSize: "0.875rem",
      fontWeight: fontWeights.regular,
      lineHeight: 1.55,
    },
    button: {
      fontSize: "0.875rem",
      fontWeight: fontWeights.semibold,
      lineHeight: 1.4,
      textTransform: "none",
    },
    caption: {
      fontSize: "0.75rem",
      fontWeight: fontWeights.regular,
      lineHeight: 1.4,
    },
    overline: {
      fontSize: "0.6875rem",
      fontWeight: fontWeights.semibold,
      letterSpacing: "0.08em",
      textTransform: "uppercase",
    },
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          minHeight: 40,
          borderRadius: radius.sm,
          paddingInline: spacingUnit * 2,
        },
        contained: {
          boxShadow: elevation.low,
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: radius.sm,
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: radius.sm,
          backgroundColor: brandColors.paper,
        },
        notchedOutline: {
          borderColor: brandColors.border,
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontWeight: fontWeights.medium,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          borderRadius: radius.md,
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          fontWeight: fontWeights.semibold,
          color: brandColors.textSecondary,
          backgroundColor: brandColors.pageBackground,
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          minHeight: 48,
          textTransform: "none",
          fontWeight: fontWeights.semibold,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: fontWeights.medium,
        },
      },
    },
    MuiTooltip: {
      defaultProps: {
        arrow: true,
      },
      styleOverrides: {
        tooltip: {
          backgroundColor: brandColors.textPrimary,
          borderRadius: radius.xs,
          fontSize: "0.75rem",
        },
        arrow: {
          color: brandColors.textPrimary,
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: radius.lg,
          boxShadow: elevation.high,
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          borderTopLeftRadius: radius.lg,
          borderBottomLeftRadius: radius.lg,
        },
      },
    },
    MuiBreadcrumbs: {
      styleOverrides: {
        li: {
          whiteSpace: "nowrap",
        },
      },
    },
    MuiSkeleton: {
      styleOverrides: {
        root: {
          borderRadius: radius.sm,
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: radius.sm,
        },
      },
    },
  },
});
