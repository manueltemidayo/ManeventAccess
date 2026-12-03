import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import { AuthLayout } from "./AuthLayout";

export type OnboardingLayoutProps = {
  heading: string;
  description: string;
  activeStep: number;
  children: ReactNode;
  footer?: ReactNode;
  maxWidth?: number | string;
};

/** Consistent onboarding screen shell with left progress panel. */
export function OnboardingLayout({
  heading,
  description,
  activeStep,
  children,
  footer,
  maxWidth = 720,
}: OnboardingLayoutProps) {
  return (
    <AuthLayout
      brand={{ variant: "onboarding", activeStep }}
      maxWidth={maxWidth}
    >
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.5, sm: 4 },
          borderRadius: 4,
          border: "1px solid",
          borderColor: "divider",
          boxShadow: "0 12px 32px rgba(20, 45, 75, 0.08)",
          backgroundColor: "#FFFFFF",
        }}
      >
        <Stack spacing={1} sx={{ mb: 4 }}>
          <Typography
            component="h1"
            variant="h4"
          >
            {heading}
          </Typography>
          <Typography color="text.secondary" sx={{ lineHeight: 1.65 }}>
            {description}
          </Typography>
        </Stack>

        {children}

        {footer ? <Stack sx={{ mt: 4 }}>{footer}</Stack> : null}
      </Paper>
    </AuthLayout>
  );
}
