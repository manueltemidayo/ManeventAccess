"use client";

import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import { AppIconButton } from "@/components/ui";
import { getWorkspacePageMeta, workspaceSidebarConfigs } from "../config/workspace-navigation";
import { useWorkspaceSession } from "../hooks/useWorkspaceSession";
import { NotificationMenu } from "./NotificationMenu";
import { ProfileMenu } from "./ProfileMenu";
import { WorkspaceSearch } from "./WorkspaceSearch";

export type DashboardHeaderProps = {
  onOpenMobileNav: () => void;
};

/** Sticky workspace header with context, search, alerts, and account controls. */
export function DashboardHeader({ onOpenMobileNav }: DashboardHeaderProps) {
  const pathname = usePathname();
  const session = useWorkspaceSession();
  const config = workspaceSidebarConfigs[session.industry];
  const pageMeta = getWorkspacePageMeta(config, pathname);

  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{
        borderBottom: 1,
        borderColor: "divider",
        backgroundColor: "background.paper",
      }}
    >
      <Toolbar sx={{ gap: 1, minHeight: { xs: 60, md: 64 } }}>
        <AppIconButton
          label="Open navigation"
          onClick={onOpenMobileNav}
          sx={{ display: { xs: "inline-flex", md: "none" } }}
        >
          <Menu size={20} />
        </AppIconButton>

        <Box sx={{ flexGrow: 1 }} />

        <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
          <WorkspaceSearch />
          <NotificationMenu />

          <Divider
            orientation="vertical"
            flexItem
            sx={{ mx: 0.5, display: { xs: "none", sm: "block" } }}
          />
          <ProfileMenu />
        </Stack>
      </Toolbar>

      <Box sx={{ px: { xs: 2, sm: 3, md: 4 }, pb: { xs: 1.5, md: 2 } }}>
        <Typography
          component="h1"
          variant="h5"
          sx={{ fontWeight: 700, letterSpacing: "-0.01em" }}
        >
          {pageMeta.title}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 0.25, maxWidth: 760 }}
        >
          {pageMeta.description}
        </Typography>
      </Box>
    </AppBar>
  );
}
