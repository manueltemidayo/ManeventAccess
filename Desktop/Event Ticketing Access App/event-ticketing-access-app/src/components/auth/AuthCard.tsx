import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";

export type AuthCardProps = {
  heading: string;
  description: string;
  children: ReactNode;
  footer?: ReactNode;
};

/** White authentication card used on the right side of split screens. */
export function AuthCard({ heading, description, children, footer }: AuthCardProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 3, sm: 4 },
        borderRadius: 4,
        border: "1px solid #E2E8F0",
        boxShadow: "0 18px 45px rgba(15, 23, 42, 0.08)",
      }}
    >
      <Stack spacing={1} sx={{ mb: 3.5 }}>
        <Typography
          component="h1"
          sx={{
            fontWeight: 800,
            fontSize: "1.75rem",
            lineHeight: 1.2,
            letterSpacing: "-0.03em",
          }}
        >
          {heading}
        </Typography>
        <Typography
          color="text.secondary"
          sx={{ fontSize: "0.875rem", lineHeight: 1.6 }}
        >
          {description}
        </Typography>
      </Stack>

      {children}

      {footer ? <Stack sx={{ mt: 3 }}>{footer}</Stack> : null}
    </Paper>
  );
}
