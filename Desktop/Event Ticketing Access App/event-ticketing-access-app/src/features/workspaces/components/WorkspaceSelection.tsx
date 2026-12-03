"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Building2, Plus, UserPlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { EmptyWorkspaceState } from "@/components/workspaces/EmptyWorkspaceState";
import { WorkspaceSelectionCard } from "@/components/workspaces/WorkspaceSelectionCard";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { useAuth } from "@/context/AuthContext";
import { dashboardRouteForIndustry, ROUTES } from "@/utils/routing";
import type { Role } from "@/types/workspace.types";

/** Returning-user workspace chooser filtered by stored memberships. */
export function WorkspaceSelection() {
  const router = useRouter();
  const { status, workspaces, memberships, selectWorkspace } = useAuth();

  function roleFor(workspaceId: string): Role {
    return (
      memberships.find((membership) => membership.workspaceId === workspaceId)?.role ??
      "MEMBER"
    );
  }

  async function openWorkspace(workspaceId: string, industry: Parameters<typeof dashboardRouteForIndustry>[0]) {
    await selectWorkspace(workspaceId);
    router.push(dashboardRouteForIndustry(industry));
  }

  return (
    <AuthLayout brand={{ variant: "onboarding", activeStep: 1 }} maxWidth={860}>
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
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{
            mb: 4,
            alignItems: { xs: "flex-start", sm: "center" },
            justifyContent: "space-between",
          }}
        >
          <Box>
            <Typography
              component="h1"
              variant="h4"
            >
              Welcome back!
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 1 }}>
              Choose a workspace to continue.
            </Typography>
          </Box>

          <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
            <Button
              variant="outlined"
              startIcon={<UserPlus size={17} />}
              onClick={() => router.push(ROUTES.workspaceJoin)}
            >
              Join Workspace
            </Button>
            <Button
              variant="contained"
              startIcon={<Plus size={17} />}
              onClick={() => router.push(ROUTES.workspaceCreate)}
            >
              Create New Workspace
            </Button>
          </Stack>
        </Stack>

        {status === "loading" ? (
          <Stack sx={{ py: 6, alignItems: "center" }}>
            <CircularProgress />
          </Stack>
        ) : workspaces.length === 0 ? (
          <EmptyWorkspaceState />
        ) : (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
              gap: 2,
            }}
          >
            {workspaces.map((workspace) => (
              <WorkspaceSelectionCard
                key={workspace.id}
                workspace={workspace}
                role={roleFor(workspace.id)}
                onOpen={() => void openWorkspace(workspace.id, workspace.industry)}
              />
            ))}
          </Box>
        )}

        <Stack direction="row" spacing={1} sx={{ mt: 4, alignItems: "center" }}>
          <Building2 size={15} color="#64748B" />
          <Typography variant="caption" color="text.secondary">
            Only workspaces you belong to are shown.
          </Typography>
        </Stack>
      </Paper>
    </AuthLayout>
  );
}
