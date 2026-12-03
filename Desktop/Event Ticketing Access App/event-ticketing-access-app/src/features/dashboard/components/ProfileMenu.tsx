"use client";

import { useState, type MouseEvent } from "react";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";
import Divider from "@mui/material/Divider";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import {
  Building2,
  ChevronDown,
  LogIn,
  LogOut,
  Settings,
  UserPlus,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { AppIconButton, UserAvatar } from "@/components/ui";
import { ROUTES } from "@/utils/routing";
import { useWorkspaceSession } from "../hooks/useWorkspaceSession";

export type ProfileMenuProps = {
  variant?: "icon" | "panel";
  onNavigate?: () => void;
};

/**
 * Account menu backed by the existing prototype auth session.
 * It is a navigation/preview surface, not an authorization boundary.
 */
export function ProfileMenu({
  variant = "icon",
  onNavigate,
}: ProfileMenuProps) {
  const router = useRouter();
  const session = useWorkspaceSession();
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [signingOut, setSigningOut] = useState(false);
  const open = Boolean(anchorEl);

  const displayName = session.user
    ? `${session.user.firstName} ${session.user.lastName}`.trim()
    : "Preview mode";
  const email = session.user?.email ?? "No active session";
  const roleLabel = session.activeRole ?? (session.isPreview ? "Preview" : "No role");
  const canManageSettings =
    session.isPreview || session.activeRole === "OWNER";

  function handleOpen(event: MouseEvent<HTMLElement>) {
    setAnchorEl(event.currentTarget);
  }

  function handleClose() {
    setAnchorEl(null);
  }

  function goTo(route: string) {
    handleClose();
    onNavigate?.();
    router.push(route);
  }

  async function handleSignOut() {
    setSigningOut(true);
    try {
      await session.signOut();
      handleClose();
      onNavigate?.();
      router.push(ROUTES.signIn);
    } finally {
      setSigningOut(false);
    }
  }

  const trigger =
    variant === "panel" ? (
      <ButtonBase
        onClick={handleOpen}
        aria-haspopup="menu"
        aria-expanded={open ? "true" : undefined}
        aria-label="Account menu"
        sx={{
          width: "100%",
          p: 1.25,
          gap: 1.25,
          justifyContent: "flex-start",
          textAlign: "left",
          borderRadius: 2,
          border: 1,
          borderColor: "divider",
          backgroundColor: "background.default",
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
        <UserAvatar
          name={displayName}
          src={session.user?.avatarUrl ?? undefined}
          size="small"
        />
        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Typography variant="body2" noWrap sx={{ fontWeight: 600 }}>
            {displayName}
          </Typography>
          <Typography
            variant="caption"
            color="text.secondary"
            noWrap
            sx={{ display: "block" }}
          >
            {roleLabel}
          </Typography>
        </Box>
        <ChevronDown size={16} aria-hidden />
      </ButtonBase>
    ) : (
      <AppIconButton
        label="Account menu"
        onClick={handleOpen}
        aria-haspopup="menu"
        aria-expanded={open ? "true" : undefined}
      >
        <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
          <UserAvatar
            name={displayName}
            src={session.user?.avatarUrl ?? undefined}
            size="small"
          />
          <Box sx={{ display: { xs: "none", sm: "block" }, lineHeight: 0 }}>
            <ChevronDown size={16} aria-hidden />
          </Box>
        </Stack>
      </AppIconButton>
    );

  return (
    <>
      {trigger}

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          paper: { sx: { minWidth: 260, mt: 1 } },
        }}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Box sx={{ px: 2, py: 1.25 }}>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {displayName}
          </Typography>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: "block", mb: 0.75 }}
          >
            {email}
          </Typography>
          <Chip
            size="small"
            label={roleLabel}
            sx={{
              backgroundColor: "primary.light",
              color: "primary.dark",
              fontWeight: 600,
            }}
          />
        </Box>
        <Divider />

        <MenuItem onClick={() => goTo(ROUTES.workspaces)}>
          <ListItemIcon>
            <Building2 size={18} />
          </ListItemIcon>
          <ListItemText primary="Switch workspace" />
        </MenuItem>

        {canManageSettings ? (
          <MenuItem onClick={() => goTo(ROUTES.modules.settings)}>
            <ListItemIcon>
              <Settings size={18} />
            </ListItemIcon>
            <ListItemText primary="Workspace settings" />
          </MenuItem>
        ) : null}

        <Divider />

        {session.user ? (
          <MenuItem onClick={() => void handleSignOut()} disabled={signingOut}>
            <ListItemIcon>
              {signingOut ? <CircularProgress size={18} /> : <LogOut size={18} />}
            </ListItemIcon>
            <ListItemText primary={signingOut ? "Signing out…" : "Sign out"} />
          </MenuItem>
        ) : (
          [
            <MenuItem key="sign-in" onClick={() => goTo(ROUTES.signIn)}>
              <ListItemIcon>
                <LogIn size={18} />
              </ListItemIcon>
              <ListItemText primary="Sign in" />
            </MenuItem>,
            <MenuItem key="create-account" onClick={() => goTo(ROUTES.signUp)}>
              <ListItemIcon>
                <UserPlus size={18} />
              </ListItemIcon>
              <ListItemText primary="Create account" />
            </MenuItem>,
          ]
        )}
      </Menu>
    </>
  );
}
