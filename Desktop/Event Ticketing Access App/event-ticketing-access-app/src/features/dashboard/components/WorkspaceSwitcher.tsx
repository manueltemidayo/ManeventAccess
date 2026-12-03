"use client";

import { useState, type MouseEvent } from "react";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import CircularProgress from "@mui/material/CircularProgress";
import Divider from "@mui/material/Divider";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ChevronsUpDown } from "lucide-react";
import { useRouter } from "next/navigation";
import { industryInfo } from "@/config/industries";
import type { Industry, Role } from "@/types/workspace.types";
import { dashboardRouteForIndustry, ROUTES } from "@/utils/routing";
import { useWorkspaceSession } from "../hooks/useWorkspaceSession";

export type WorkspaceSwitcherProps = {
  compact?: boolean;
  onSwitch?: () => void;
};

function workspaceInitial(name: string): string {
  return name.trim().charAt(0).toUpperCase() || "G";
}

function roleForWorkspace(role: Role | null): string {
  return role ?? "Preview";
}

/** Workspace picker backed by the existing auth/workspace membership store. */
export function WorkspaceSwitcher({
  compact = false,
  onSwitch,
}: WorkspaceSwitcherProps) {
  const router = useRouter();
  const session = useWorkspaceSession();
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const open = Boolean(anchorEl);
  const currentName =
    session.activeWorkspace?.name ??
    `${industryInfo(session.industry).shortLabel} preview`;
  const currentIndustry = session.activeWorkspace?.industry ?? session.industry;
  const currentRole = session.activeRole ?? "Preview";

  function handleOpen(event: MouseEvent<HTMLElement>) {
    setAnchorEl(event.currentTarget);
    setError(null);
  }

  function handleClose() {
    setAnchorEl(null);
    setError(null);
  }

  function goTo(route: string) {
    handleClose();
    onSwitch?.();
    router.push(route);
  }

  async function handleSelect(workspaceId: string, industry: Industry) {
    setBusyId(workspaceId);
    setError(null);

    try {
      await session.selectWorkspace(workspaceId);
      goTo(dashboardRouteForIndustry(industry));
    } catch (selectionError) {
      setError(
        selectionError instanceof Error
          ? selectionError.message
          : "Unable to switch workspace.",
      );
    } finally {
      setBusyId(null);
    }
  }

  return (
    <Box sx={{ width: "100%" }}>
      <ButtonBase
        onClick={handleOpen}
        aria-haspopup="menu"
        aria-expanded={open ? "true" : undefined}
        aria-label="Switch workspace"
        sx={{
          width: "100%",
          p: compact ? 0.75 : 1.25,
          borderRadius: 2,
          border: 1,
          borderColor: "divider",
          backgroundColor: "background.default",
          justifyContent: compact ? "center" : "flex-start",
          gap: 1.25,
          transition: "border-color 140ms ease, background-color 140ms ease",
          "&:hover": {
            borderColor: "primary.main",
            backgroundColor: "primary.light",
          },
          "&:focus-visible": {
            outline: "2px solid",
            outlineColor: "primary.main",
            outlineOffset: 2,
          },
        }}
      >
        <Avatar
          src={session.activeWorkspace?.logo ?? undefined}
          sx={{
            width: 34,
            height: 34,
            flexShrink: 0,
            fontSize: "0.9rem",
            fontWeight: 700,
            backgroundColor: "primary.main",
            color: "primary.contrastText",
          }}
        >
          {workspaceInitial(currentName)}
        </Avatar>

        {!compact ? (
          <>
            <Box sx={{ minWidth: 0, flex: 1, textAlign: "left" }}>
              <Typography variant="body2" noWrap sx={{ fontWeight: 700 }}>
                {currentName}
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                noWrap
                sx={{ display: "block" }}
              >
                {industryInfo(currentIndustry).shortLabel} · {currentRole}
              </Typography>
            </Box>
            <ChevronsUpDown size={16} aria-hidden />
          </>
        ) : null}
      </ButtonBase>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          paper: { sx: { mt: 1, minWidth: 280, maxWidth: 320 } },
        }}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
      >
        <Box sx={{ px: 2, py: 1 }}>
          <Typography variant="caption" color="text.secondary">
            Switch workspace
          </Typography>
        </Box>

        {session.workspaces.length > 0 ? (
          session.workspaces.map((workspace) => {
            const role =
              session.memberships.find(
                (membership) => membership.workspaceId === workspace.id,
              )?.role ?? null;
            const selected = workspace.id === session.activeWorkspace?.id;
            const busy = busyId === workspace.id;

            return (
              <MenuItem
                key={workspace.id}
                selected={selected}
                disabled={Boolean(busyId)}
                onClick={() => void handleSelect(workspace.id, workspace.industry)}
                sx={{ gap: 1.5, py: 1.25 }}
              >
                <Avatar
                  src={workspace.logo ?? undefined}
                  sx={{
                    width: 32,
                    height: 32,
                    backgroundColor: selected ? "primary.main" : "primary.light",
                    color: selected ? "primary.contrastText" : "primary.dark",
                    fontSize: "0.85rem",
                    fontWeight: 700,
                  }}
                >
                  {workspaceInitial(workspace.name)}
                </Avatar>
                <Box sx={{ minWidth: 0, flex: 1 }}>
                  <Typography variant="body2" noWrap sx={{ fontWeight: 600 }}>
                    {workspace.name}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    noWrap
                    sx={{ display: "block" }}
                  >
                    {industryInfo(workspace.industry).shortLabel} ·{" "}
                    {roleForWorkspace(role)}
                  </Typography>
                </Box>
                {busy ? <CircularProgress size={16} /> : null}
              </MenuItem>
            );
          })
        ) : (
          <Box sx={{ px: 2, pb: 1.5 }}>
            <Typography variant="body2" color="text.secondary">
              No workspaces yet.
            </Typography>
          </Box>
        )}

        <Divider />

        <MenuItem onClick={() => goTo(ROUTES.workspaces)}>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <Typography variant="body2">Manage workspaces</Typography>
          </Stack>
        </MenuItem>
        <MenuItem onClick={() => goTo(ROUTES.workspaceCreate)}>
          <Typography variant="body2">Create workspace</Typography>
        </MenuItem>
        <MenuItem onClick={() => goTo(ROUTES.workspaceJoin)}>
          <Typography variant="body2">Join workspace</Typography>
        </MenuItem>

        {error ? (
          <Box sx={{ px: 2, pb: 1.5 }}>
            <Typography variant="caption" color="error.main">
              {error}
            </Typography>
          </Box>
        ) : null}
      </Menu>
    </Box>
  );
}
