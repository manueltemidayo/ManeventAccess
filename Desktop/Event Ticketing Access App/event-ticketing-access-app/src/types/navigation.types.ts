import type { LucideIcon } from "lucide-react";
import type { Role } from "./workspace.types";

/** Shared navigation types for workspace-aware dashboard menus. */
export type WorkspaceNavigationVisibility = {
  role: Role | null;
  permissions?: string[];
};

export type WorkspaceNavigationItem = {
  /** Stable key for expansion state and React lists. */
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
  description?: string;
  children?: WorkspaceNavigationItem[];
  /** Omit to show the item to every role. */
  roles?: Role[];
  /** Reserved for future permission-backed authorization. */
  permissions?: string[];
  badge?: string;
};

export type WorkspaceNavigationSection = {
  id: string;
  title: string;
  items: WorkspaceNavigationItem[];
};

export type WorkspaceSidebarConfig = {
  defaultTitle: string;
  defaultDescription: string;
  primaryAction: {
    label: string;
    href: string;
  };
  sections: WorkspaceNavigationSection[];
};
