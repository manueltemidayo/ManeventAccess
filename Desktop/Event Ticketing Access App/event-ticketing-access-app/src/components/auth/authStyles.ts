import type { SxProps, Theme } from "@mui/material/styles";

/**
 * Shared visual values for the reference authentication screens.
 * Keeping them here means the same colours and shapes are reused everywhere.
 */
export const authColors = {
  navy: "#0B2239",
  navyCard: "#122E48",
  teal: "#0B5D4E",
  tealBright: "#0F6E5C",
  mint: "#2DD4BF",
  input: "#F1F5F9",
  border: "#E2E8F0",
  muted: "#64748B",
} as const;

export const authInputSx: SxProps<Theme> = {
  "& .MuiOutlinedInput-root": {
    backgroundColor: authColors.input,
    borderRadius: "10px",
    "& fieldset": { borderColor: authColors.border },
    "&:hover fieldset": { borderColor: "#CBD5E1" },
    "&.Mui-focused fieldset": { borderColor: authColors.teal },
  },
  "& .MuiInputLabel-root": {
    fontSize: "0.875rem",
  },
  "& .MuiInputBase-input": {
    fontSize: "0.95rem",
  },
};

export const authPrimaryButtonSx: SxProps<Theme> = {
  minHeight: 48,
  borderRadius: "10px",
  backgroundColor: authColors.teal,
  color: "#FFFFFF",
  textTransform: "none",
  fontWeight: 700,
  fontSize: "0.95rem",
  boxShadow: "0 10px 22px rgba(11, 93, 78, 0.22)",
  "&:hover": {
    backgroundColor: "#094C40",
  },
};
