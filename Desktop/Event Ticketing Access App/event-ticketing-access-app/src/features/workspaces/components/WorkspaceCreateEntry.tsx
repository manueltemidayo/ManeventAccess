"use client";

import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ArrowRight, ClipboardCheck, Building2, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { SecondaryButton, PrimaryButton } from "@/components/ui";
import { ROUTES } from "@/utils/routing";

const steps = [
  {
    icon: <ClipboardCheck size={20} />,
    title: "Confirm your account",
    description: "Review your profile and choose how you use Gateway.",
  },
  {
    icon: <Building2 size={20} />,
    title: "Add workspace details",
    description: "Choose an industry and describe your organization.",
  },
  {
    icon: <Sparkles size={20} />,
    title: "Review and create",
    description: "Confirm everything, then open your new workspace.",
  },
];

/** Entry point for users who need a workspace before they can continue. */
export function WorkspaceCreateEntry() {
  const router = useRouter();

  return (
    <AuthLayout brand={{ variant: "onboarding", activeStep: 1 }} maxWidth={620}>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, sm: 4 },
          borderRadius: 4,
          border: "1px solid",
          borderColor: "divider",
          boxShadow: "0 14px 38px rgba(20, 45, 75, 0.09)",
        }}
      >
        <Stack spacing={2.5}>
          <Box>
            <Typography
              component="h1"
              variant="h4"
            >
              Create a new workspace
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.65 }}>
              Set up a workspace for your organization, then invite your team
              when you&apos;re ready. Your existing account details are preserved.
            </Typography>
          </Box>

          <Stack spacing={1.5}>
            {steps.map((step, index) => (
              <Stack
                key={step.title}
                direction="row"
                spacing={1.75}
                sx={{
                  p: 2,
                  borderRadius: 3,
                  alignItems: "flex-start",
                  backgroundColor: "background.default",
                  border: "1px solid",
                  borderColor: "divider",
                }}
              >
                <Box
                  aria-hidden
                  sx={{
                    width: 38,
                    height: 38,
                    borderRadius: 2.5,
                    display: "grid",
                    placeItems: "center",
                    bgcolor: "primarySoft",
                    color: "primary.main",
                    flexShrink: 0,
                  }}
                >
                  {step.icon}
                </Box>
                <Box>
                  <Typography sx={{ fontWeight: 700, fontSize: "0.95rem" }}>
                    {index + 1}. {step.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 0.3, fontSize: "0.85rem" }}
                  >
                    {step.description}
                  </Typography>
                </Box>
              </Stack>
            ))}
          </Stack>

          <PrimaryButton
            fullWidth
            onClick={() => router.push(ROUTES.accountType)}
            endIcon={<ArrowRight size={17} />}
            sx={{ minHeight: 46 }}
          >
            Start guided setup
          </PrimaryButton>

          <Stack direction="row" spacing={1.5} sx={{ justifyContent: "space-between" }}>
            <SecondaryButton onClick={() => router.push(ROUTES.workspaces)}>
              Back to workspaces
            </SecondaryButton>
            <SecondaryButton onClick={() => router.push(ROUTES.workspaceJoin)}>
              Join an existing workspace
            </SecondaryButton>
          </Stack>
        </Stack>
      </Paper>
    </AuthLayout>
  );
}
