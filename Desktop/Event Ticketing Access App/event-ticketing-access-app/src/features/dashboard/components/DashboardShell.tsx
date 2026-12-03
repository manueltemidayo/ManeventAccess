"use client";

import { useState, type ReactNode } from "react";
import Box from "@mui/material/Box";
import { AppDrawer } from "@/components/ui";
import { DashboardContent } from "./DashboardContent";
import { DashboardHeader } from "./DashboardHeader";
import { DashboardSidebar } from "./DashboardSidebar";

export type DashboardShellProps = {
  children: ReactNode;
};

/**
 * Client shell for the shared dashboard layout.
 *
 * It owns only presentation state: desktop sidebar collapse and the mobile
 * navigation drawer. Next.js preserves this layout across dashboard routes.
 */
export function DashboardShell({ children }: DashboardShellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  function toggleCollapsed() {
    setCollapsed((current) => !current);
  }

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "background.default",
      }}
    >
      <Box
        component="aside"
        sx={{
          display: { xs: "none", md: "block" },
          flexShrink: 0,
          position: "sticky",
          top: 0,
          height: "100vh",
          width: collapsed ? 80 : 264,
          transition: "width 160ms ease",
        }}
      >
        <DashboardSidebar collapsed={collapsed} onToggle={toggleCollapsed} />
      </Box>

      <AppDrawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        title="Workspace menu"
        anchor="left"
      >
        <DashboardSidebar
          collapsed={false}
          mobile
          onNavigate={() => setMobileOpen(false)}
        />
      </AppDrawer>

      <Box sx={{ display: "flex", flexDirection: "column", flex: 1, minWidth: 0 }}>
        <DashboardHeader onOpenMobileNav={() => setMobileOpen(true)} />
        <DashboardContent>{children}</DashboardContent>
      </Box>
    </Box>
  );
}
