"use client";

import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { PanelLeftClose, PanelLeftOpen, ShieldCheck } from "lucide-react";
import { AppIconButton, AppTooltip } from "@/components/ui";
import { appConfig } from "@/config/app-config";
import { DashboardNavigation } from "./DashboardNavigation";
import { ProfileMenu } from "./ProfileMenu";
import { WorkspaceSwitcher } from "./WorkspaceSwitcher";
import { useWorkspaceSession } from "../hooks/useWorkspaceSession";

export type DashboardSidebarProps = {
  collapsed: boolean;
  onToggle?: () => void;
  onNavigate?: () => void;
  /** Used by the mobile drawer, where collapse controls are unnecessary. */
  mobile?: boolean;
};

/**
 * Desktop and mobile workspace sidebar.
 *
 * The active industry is resolved by the shared navigation/hook layer, so this
 * component only owns presentation.
 */
export function DashboardSidebar({
  collapsed,
  onToggle,
  onNavigate,
  mobile = false,
}: DashboardSidebarProps) {
  const session = useWorkspaceSession();

  return (
    <Stack
      sx={{
        height: "100%",
        minHeight: 0,
        p: collapsed ? 1.25 : 2,
        gap: 1.75,
        backgroundColor: "background.paper",
        borderRight: mobile ? 0 : 1,
        borderColor: "divider",
      }}
    >
      <Stack
        direction="row"
        sx={{ alignItems: "center", justifyContent: "space-between", gap: 1 }}
      >
        <Box
          component={Link}
          href={session.dashboardRoute}
          onClick={onNavigate}
          aria-label={`${appConfig.name} workspace overview`}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.25,
            minWidth: 0,
            color: "text.primary",
            textDecoration: "none",
            borderRadius: 2,
            "&:focus-visible": {
              outline: "2px solid",
              outlineColor: "primary.main",
              outlineOffset: 2,
            },
          }}
        >
          <Box
            aria-hidden
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 36,
              height: 36,
              flexShrink: 0,
              borderRadius: 2,
              backgroundColor: "primary.light",
              color: "primary.dark",
            }}
          >
            <ShieldCheck size={20} />
          </Box>
          {!collapsed ? (
            <Typography variant="subtitle2" noWrap>
              {appConfig.shortName}
            </Typography>
          ) : null}
        </Box>

        {!mobile && !collapsed && onToggle ? (
          <AppTooltip title="Collapse sidebar">
            <AppIconButton
              label="Collapse sidebar"
              size="small"
              onClick={onToggle}
            >
              <PanelLeftClose size={18} />
            </AppIconButton>
          </AppTooltip>
        ) : null}
      </Stack>

      {!mobile && collapsed && onToggle ? (
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <AppTooltip title="Expand sidebar">
            <AppIconButton
              label="Expand sidebar"
              size="small"
              onClick={onToggle}
            >
              <PanelLeftOpen size={18} />
            </AppIconButton>
          </AppTooltip>
        </Box>
      ) : null}

      <WorkspaceSwitcher compact={collapsed} onSwitch={onNavigate} />

      <Divider />

      <Box
        sx={{
          flex: 1,
          minHeight: 0,
          overflowY: "auto",
          overflowX: "hidden",
          px: collapsed ? 0 : 0.25,
          mr: collapsed ? 0 : -0.25,
        }}
      >
        <DashboardNavigation
          collapsed={collapsed}
          onNavigate={onNavigate}
          onExpandRequest={
            collapsed && onToggle
              ? () => {
                  onToggle();
                }
              : undefined
          }
        />
      </Box>

      <Divider />

      <Box sx={{ flexShrink: 0 }}>
        {collapsed ? (
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <ProfileMenu variant="icon" />
          </Box>
        ) : (
          <ProfileMenu variant="panel" onNavigate={onNavigate} />
        )}
      </Box>
    </Stack>
  );
}
