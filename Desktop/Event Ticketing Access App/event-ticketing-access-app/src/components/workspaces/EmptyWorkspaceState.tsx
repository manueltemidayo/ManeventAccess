"use client";

import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { Building2, UserPlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { EmptyState, PrimaryButton } from "@/components/ui";
import { ROUTES } from "@/utils/routing";

/** Shown when a signed-in user has no workspace memberships. */
export function EmptyWorkspaceState() {
  const router = useRouter();

  return (
    <EmptyState
      icon={<Building2 size={28} />}
      title="You don't have a workspace yet"
      description="Create a new workspace for your organization or join an existing one."
      action={
        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
          <PrimaryButton onClick={() => router.push(ROUTES.workspaceCreate)}>
            Create a Workspace
          </PrimaryButton>
          <Button
            variant="outlined"
            startIcon={<UserPlus size={17} />}
            onClick={() => router.push(ROUTES.workspaceJoin)}
          >
            Join a Workspace
          </Button>
        </Stack>
      }
    />
  );
}
