"use client";

import { useState, type MouseEvent } from "react";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Menu from "@mui/material/Menu";
import Typography from "@mui/material/Typography";
import { Bell } from "lucide-react";
import { AppIconButton, EmptyState } from "@/components/ui";

/** Notification entry point. Real workspace activity is outside Phase 1. */
export function NotificationMenu() {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const open = Boolean(anchorEl);

  function handleOpen(event: MouseEvent<HTMLElement>) {
    setAnchorEl(event.currentTarget);
  }

  function handleClose() {
    setAnchorEl(null);
  }

  return (
    <>
      <AppIconButton
        label="Notifications"
        onClick={handleOpen}
        aria-haspopup="menu"
        aria-expanded={open ? "true" : undefined}
      >
        <Bell size={20} />
      </AppIconButton>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          paper: { sx: { width: 320, mt: 1 } },
        }}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Box sx={{ px: 2, py: 1.25 }}>
          <Typography variant="subtitle2">Notifications</Typography>
          <Typography variant="caption" color="text.secondary">
            Workspace activity and alerts
          </Typography>
        </Box>
        <Divider />
        <Box sx={{ px: 2 }}>
          <EmptyState
            title="No notifications yet"
            description="Workspace alerts will appear here when notification features are added."
            icon={<Bell size={24} />}
          />
        </Box>
      </Menu>
    </>
  );
}
