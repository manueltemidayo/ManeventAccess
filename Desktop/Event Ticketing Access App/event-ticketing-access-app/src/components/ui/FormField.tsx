import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";

export type FormFieldProps = {
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
};

/** Lightweight labelled wrapper for custom form controls. */
export function FormField({
  label,
  required = false,
  hint,
  error,
  children,
}: FormFieldProps) {
  return (
    <Stack spacing={0.75}>
      <Typography
        component="label"
        sx={{ fontSize: "0.8125rem", fontWeight: 600, color: "text.primary" }}
      >
        {label}
        {required ? (
          <Typography component="span" sx={{ color: "error.main", ml: 0.4 }}>
            *
          </Typography>
        ) : null}
      </Typography>
      {children}
      {error ? (
        <Typography variant="caption" sx={{ color: "error.main" }}>
          {error}
        </Typography>
      ) : hint ? (
        <Typography variant="caption" color="text.secondary">
          {hint}
        </Typography>
      ) : null}
    </Stack>
  );
}
