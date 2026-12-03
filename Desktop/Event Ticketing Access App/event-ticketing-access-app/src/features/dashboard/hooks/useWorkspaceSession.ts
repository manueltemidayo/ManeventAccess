"use client";

import { useMemo } from "react";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import type { Industry, Role, Workspace, WorkspaceMembership } from "@/types/workspace.types";
import type { User } from "@/types/auth.types";
import {
  dashboardRouteForIndustry,
  industryFromDashboardPath,
} from "@/utils/routing";

export type WorkspaceSessionSnapshot = {
  status: "loading" | "ready";
  user: User | null;
  workspaces: Workspace[];
  memberships: WorkspaceMembership[];
  activeWorkspace: Workspace | null;
  activeMembership: WorkspaceMembership | null;
  activeRole: Role | null;
  /** Role used only for frontend nav visibility. Preview mode uses OWNER. */
  navigationRole: Role | null;
  industry: Industry;
  dashboardRoute: string;
  isPreview: boolean;
  selectWorkspace: (workspaceId: string) => Promise<Workspace>;
  signOut: () => Promise<void>;
};

/**
 * Derives workspace-aware values from the existing auth store without adding
 * another provider or duplicating the browser-backed session logic.
 *
 * The URL industry wins on industry dashboard routes so users can preview the
 * correct sidebar, while the selected workspace is only "active" when its
 * industry matches the route. Generic routes such as /dashboard/settings use
 * the selected workspace instead.
 */
export function useWorkspaceSession(): WorkspaceSessionSnapshot {
  const auth = useAuth();
  const pathname = usePathname();

  return useMemo(() => {
    const selectedWorkspace =
      auth.workspaces.find((workspace) => workspace.id === auth.selectedWorkspaceId) ?? null;

    const routeIndustry = industryFromDashboardPath(pathname);
    const industry = routeIndustry ?? selectedWorkspace?.industry ?? "EVENTS";

    const activeWorkspace =
      selectedWorkspace &&
      (!routeIndustry || selectedWorkspace.industry === routeIndustry)
        ? selectedWorkspace
        : null;

    const activeMembership = activeWorkspace
      ? auth.memberships.find(
          (membership) => membership.workspaceId === activeWorkspace.id,
        ) ?? null
      : null;

    const activeRole = activeMembership?.role ?? null;
    const isPreview = !activeWorkspace;

    return {
      status: auth.status,
      user: auth.user,
      workspaces: auth.workspaces,
      memberships: auth.memberships,
      activeWorkspace,
      activeMembership,
      activeRole,
      // Previewing an industry route without membership still needs a complete
      // menu for layout testing. Real roles always win when a workspace is active.
      navigationRole: activeRole ?? (isPreview ? "OWNER" : null),
      industry,
      dashboardRoute: dashboardRouteForIndustry(industry),
      isPreview,
      selectWorkspace: auth.selectWorkspace,
      signOut: auth.signOut,
    };
  }, [
    auth.memberships,
    auth.selectWorkspace,
    auth.selectedWorkspaceId,
    auth.signOut,
    auth.status,
    auth.user,
    auth.workspaces,
    pathname,
  ]);
}
