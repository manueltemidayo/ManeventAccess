import type { LucideIcon } from "lucide-react";
import {
  CalendarDays,
  ChartNoAxesCombined,
  Church,
  ClipboardCheck,
  GraduationCap,
  LayoutDashboard,
  Settings,
  Ticket,
  Trees,
  UserCog,
  UsersRound,
} from "lucide-react";

/**
 * Future tenant contexts can use these values to filter the menu.
 * No organization context exists yet, so all items are currently visible.
 */
export type OrganizationType = "organizer" | "school" | "church" | "park";

export type DashboardNavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  organizationTypes?: OrganizationType[];
  permissions?: string[];
};

export const dashboardNavigation: DashboardNavItem[] = [
  {
    label: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Events",
    href: "/dashboard/events",
    icon: CalendarDays,
  },
  {
    label: "Education",
    href: "/dashboard/education",
    icon: GraduationCap,
  },
  {
    label: "Church",
    href: "/dashboard/church",
    icon: Church,
  },
  {
    label: "Recreation",
    href: "/dashboard/recreation",
    icon: Trees,
  },
  {
    label: "Tickets",
    href: "/dashboard/tickets",
    icon: Ticket,
  },
  {
    label: "Attendance",
    href: "/dashboard/attendance",
    icon: ClipboardCheck,
  },
  {
    label: "People",
    href: "/dashboard/people",
    icon: UsersRound,
  },
  {
    label: "Staff",
    href: "/dashboard/staff",
    icon: UserCog,
  },
  {
    label: "Reports",
    href: "/dashboard/reports",
    icon: ChartNoAxesCombined,
  },
  {
    label: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
];

type NavigationOptions = {
  organizationType?: OrganizationType;
  permissions?: string[];
};

/**
 * Returns the menu for a tenant/permission combination.
 *
 * Phase 3 calls this without options, which intentionally returns every item.
 * Later phases can pass the active organization and staff permissions here.
 */
export function getDashboardNavigation(
  options: NavigationOptions = {},
): DashboardNavItem[] {
  const { organizationType, permissions = [] } = options;

  return dashboardNavigation.filter((item) => {
    const organizationAllowed =
      !item.organizationTypes?.length ||
      Boolean(
        organizationType && item.organizationTypes.includes(organizationType),
      );

    const permissionAllowed =
      !item.permissions?.length ||
      item.permissions.some((permission) => permissions.includes(permission));

    return organizationAllowed && permissionAllowed;
  });
}

/** Finds a nav item from a URL slug, used by breadcrumbs and placeholders. */
export function getNavItemBySlug(slug: string): DashboardNavItem | undefined {
  return dashboardNavigation.find(
    (item) =>
      item.href !== "/dashboard" && item.href.endsWith(`/${slug}`),
  );
}
