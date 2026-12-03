"use client";

import Avatar from "@mui/material/Avatar";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { keyframes } from "@emotion/react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { PrimaryButton } from "@/components/ui";
import { industryInfo } from "@/config/industries";
import { useAuth } from "@/context/AuthContext";
import { useOnboarding } from "@/context/OnboardingContext";
import { dashboardRouteForIndustry, ROUTES } from "@/utils/routing";

const popIn = keyframes({
  from: { opacity: 0, transform: "scale(0.88)" },
  to: { opacity: 1, transform: "scale(1)" },
});

/** Success destination after the prototype workspace record is created. */
export function WorkspaceSuccess() {
  const router = useRouter();
  const { workspaces, selectedWorkspaceId } = useAuth();
  const { state } = useOnboarding();

  const workspace =
    workspaces.find((item) => item.id === state.createdWorkspaceId) ||
    workspaces.find((item) => item.id === selectedWorkspaceId) ||
    workspaces[0];

  const dashboardRoute = workspace
    ? dashboardRouteForIndustry(workspace.industry)
    : ROUTES.workspaces;

  return (
    <AuthLayout brand={{ variant: "onboarding", activeStep: 3 }} maxWidth={620}>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, sm: 5 },
          borderRadius: 4,
          border: "1px solid",
          borderColor: "divider",
          textAlign: "center",
          boxShadow: "0 14px 38px rgba(20, 45, 75, 0.09)",
        }}
      >
        <Stack spacing={2.5} sx={{ alignItems: "center" }}>
          <Box
            aria-hidden
            sx={{
              width: 76,
              height: 76,
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              backgroundColor: "#E7F5F2",
              color: "success.main",
              animation: `${popIn} 420ms ease-out`,
            }}
          >
            <CheckCircle2 size={42} strokeWidth={1.8} />
          </Box>

          <Box>
            <Typography
              component="h1"
              variant="h4"
            >
              Your workspace is ready!
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.65 }}>
              Your Gateway workspace has been successfully created. You&apos;re
              ready to start managing your operations.
            </Typography>
          </Box>

          {workspace ? (
            <Paper
              variant="outlined"
              sx={{
                p: 3,
                width: "100%",
                borderRadius: 3,
                borderColor: "divider",
                textAlign: "left",
              }}
            >
              <Stack spacing={2}>
                <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                  <Avatar
                    src={workspace.logo ?? undefined}
                    alt=""
                    variant="rounded"
                    sx={{
                      width: 54,
                      height: 54,
                      bgcolor: "primarySoft",
                      color: "primary.main",
                      fontWeight: 700,
                    }}
                  >
                    {workspace.name.slice(0, 2).toUpperCase()}
                  </Avatar>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography sx={{ fontWeight: 700 }}>{workspace.name}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {workspace.organizationName}
                    </Typography>
                  </Box>
                </Stack>

                <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
                  <Chip
                    size="small"
                    label={industryInfo(workspace.industry).label}
                    sx={{ bgcolor: "primarySoft", color: "primary.dark" }}
                  />
                  <Chip size="small" variant="outlined" label="Role: Owner" />
                </Stack>

                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Workspace URL
                  </Typography>
                  <Typography sx={{ fontWeight: 600, wordBreak: "break-all" }}>
                    gateway.com/workspace/{workspace.slug}
                  </Typography>
                </Box>
              </Stack>
            </Paper>
          ) : (
            <Alert severity="warning" sx={{ width: "100%", textAlign: "left" }}>
              We couldn&apos;t find the created workspace in this browser. Return
              to your workspaces to continue.
            </Alert>
          )}

          <PrimaryButton
            fullWidth
            onClick={() => router.push(dashboardRoute)}
            endIcon={<ArrowRight size={17} />}
            sx={{ minHeight: 46 }}
          >
            Go to My Dashboard
          </PrimaryButton>
        </Stack>
      </Paper>
    </AuthLayout>
  );
}
