"use client";

import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ArrowLeft, Link2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { PrimaryButton, SecondaryButton, TextInput } from "@/components/ui";
import { useAuth } from "@/context/AuthContext";
import { PROTOTYPE_INVITE_CODE } from "@/services/workspace.service";
import { dashboardRouteForIndustry, ROUTES } from "@/utils/routing";

/** Placeholder invitation entry backed by one working prototype code. */
export function JoinWorkspaceForm() {
  const router = useRouter();
  const { joinWorkspace } = useAuth();
  const [invitation, setInvitation] = useState("");
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const invalid = touched && !invitation.trim();

  async function handleSubmit() {
    setTouched(true);
    if (!invitation.trim()) return;

    setLoading(true);
    setErrorMessage(null);
    try {
      const { workspace } = await joinWorkspace(invitation);
      router.push(dashboardRouteForIndustry(workspace.industry));
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "We couldn't join that workspace.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout brand={{ variant: "onboarding", activeStep: 1 }} maxWidth={560}>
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
              Join a workspace
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.65 }}>
              Enter an invitation code or link to request access to an existing
              Gateway workspace.
            </Typography>
          </Box>

          <TextInput
            label="Invitation code or link"
            value={invitation}
            placeholder={PROTOTYPE_INVITE_CODE}
            onChange={(event) => setInvitation(event.target.value)}
            onBlur={() => setTouched(true)}
            error={invalid}
            helperText={invalid ? "Enter an invitation code or link." : undefined}
          />

          <Alert severity="info" icon={<Link2 size={17} />}>
            Invitation delivery is not implemented in this phase. Use the demo
            code <strong>{PROTOTYPE_INVITE_CODE}</strong> to test the flow.
          </Alert>

          {errorMessage ? <Alert severity="error">{errorMessage}</Alert> : null}

          <PrimaryButton
            fullWidth
            onClick={handleSubmit}
            disabled={loading}
            startIcon={loading ? <CircularProgress size={16} color="inherit" /> : null}
            sx={{ minHeight: 46 }}
          >
            {loading ? "Checking invitation..." : "Join Workspace"}
          </PrimaryButton>

          <SecondaryButton
            startIcon={<ArrowLeft size={17} />}
            onClick={() => router.push(ROUTES.workspaces)}
            sx={{ alignSelf: "flex-start", color: "text.secondary" }}
          >
            Back to workspaces
          </SecondaryButton>
        </Stack>
      </Paper>
    </AuthLayout>
  );
}
