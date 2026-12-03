import {
  Building,
  CalendarCheck,
  CalendarDays,
  ChartNoAxesCombined,
  Church,
  ClipboardCheck,
  ClipboardList,
  DoorOpen,
  FileClock,
  GraduationCap,
  LayoutDashboard,
  QrCode,
  ScanLine,
  Settings,
  SlidersHorizontal,
  Ticket,
  TicketCheck,
  TicketPercent,
  Trees,
  UserCog,
  UserRoundCheck,
  Users,
  UsersRound,
} from "lucide-react";
import type {
  WorkspaceNavigationItem,
  WorkspaceNavigationSection,
  WorkspaceNavigationVisibility,
  WorkspaceSidebarConfig,
} from "@/types/navigation.types";
import type { Industry, Role } from "@/types/workspace.types";
import { ROUTES } from "@/utils/routing";

/**
 * Phase 1 navigation samples.
 *
 * Destinations point at the existing placeholder dashboard routes so the
 * shared layout can be tested without inventing industry workflows yet.
 */
const ALL_ROLES: Role[] = ["OWNER", "ADMIN", "STAFF", "MEMBER"];
const OPERATIONAL_ROLES: Role[] = ["OWNER", "ADMIN", "STAFF"];
const ADMIN_ROLES: Role[] = ["OWNER", "ADMIN"];
const OWNER_ROLES: Role[] = ["OWNER"];

function leaf(
  id: string,
  label: string,
  href: string,
  icon: WorkspaceNavigationItem["icon"],
  description: string,
  roles: Role[] = ALL_ROLES,
  badge?: string,
): WorkspaceNavigationItem {
  return { id, label, href, icon, description, roles, badge };
}

function group(
  id: string,
  label: string,
  href: string,
  icon: WorkspaceNavigationItem["icon"],
  description: string,
  children: WorkspaceNavigationItem[],
  roles: Role[] = OPERATIONAL_ROLES,
  badge?: string,
): WorkspaceNavigationItem {
  return { id, label, href, icon, description, children, roles, badge };
}

const eventsConfig: WorkspaceSidebarConfig = {
  defaultTitle: "Events workspace",
  defaultDescription:
    "Overview of events, ticket sales, attendees, and access operations.",
  primaryAction: {
    label: "Create Event",
    href: ROUTES.eventPaths.create,
  },
  sections: [
    {
      id: "workspace",
      title: "Workspace",
      items: [
        leaf(
          "overview",
          "Overview",
          ROUTES.eventPaths.overview,
          LayoutDashboard,
          "Event portfolio snapshot.",
        ),
        group(
          "event-management",
          "Event Management",
          ROUTES.eventPaths.all,
          CalendarDays,
          "Manage the full event lifecycle.",
          [
            leaf(
              "all-events",
              "All Events",
              ROUTES.eventPaths.all,
              CalendarDays,
              "Browse every event in this workspace.",
            ),
            leaf(
              "create-event",
              "Create Event",
              ROUTES.eventPaths.create,
              CalendarCheck,
              "Start a new event draft.",
              OPERATIONAL_ROLES,
            ),
            leaf(
              "draft-events",
              "Draft Events",
              ROUTES.eventPaths.drafts,
              FileClock,
              "Events that are not yet published.",
              OPERATIONAL_ROLES,
              "4",
            ),
            leaf(
              "published-events",
              "Published Events",
              ROUTES.eventPaths.published,
              TicketCheck,
              "Events currently visible to attendees.",
            ),
            leaf(
              "past-events",
              "Past Events",
              ROUTES.eventPaths.past,
              ClipboardCheck,
              "Completed event history.",
            ),
          ],
        ),
        group(
          "ticket-management",
          "Ticket Management",
          ROUTES.eventPaths.tickets,
          Ticket,
          "Ticket types, inventory, and availability.",
          [
            leaf(
              "all-tickets",
              "All Tickets",
              ROUTES.eventPaths.tickets,
              Ticket,
              "View issued tickets.",
            ),
            leaf(
              "ticket-types",
              "Ticket Types",
              ROUTES.eventPaths.ticketTypes,
              TicketPercent,
              "Manage ticket categories.",
              OPERATIONAL_ROLES,
            ),
            leaf(
              "ticket-inventory",
              "Ticket Inventory",
              ROUTES.eventPaths.ticketInventory,
              ClipboardList,
              "Track remaining inventory.",
              OPERATIONAL_ROLES,
            ),
          ],
          ALL_ROLES,
        ),
        group(
          "orders-sales",
          "Orders & Sales",
          ROUTES.eventPaths.orders,
          ChartNoAxesCombined,
          "Orders, transactions, and sales reporting.",
          [
            leaf(
              "all-orders",
              "All Orders",
              ROUTES.eventPaths.orders,
              ClipboardList,
              "Review customer orders.",
            ),
            leaf(
              "transactions",
              "Transactions",
              ROUTES.eventPaths.transactions,
              ChartNoAxesCombined,
              "Payment transaction history.",
              ADMIN_ROLES,
            ),
          ],
        ),
        group(
          "attendees",
          "Attendees",
          ROUTES.eventPaths.attendees,
          UsersRound,
          "Attendee records and guest lists.",
          [
            leaf(
              "all-attendees",
              "All Attendees",
              ROUTES.eventPaths.attendees,
              UsersRound,
              "Attendee directory.",
            ),
            leaf(
              "guest-list",
              "Guest List",
              ROUTES.eventPaths.guestList,
              Users,
              "Event guest list.",
            ),
          ],
          ALL_ROLES,
        ),
        group(
          "access-control",
          "Access Control",
          ROUTES.eventPaths.accessControl,
          QrCode,
          "QR validation and attendee movement.",
          [
            leaf(
              "qr-scanner",
              "QR Scanner",
              ROUTES.eventPaths.scanner,
              QrCode,
              "Validate tickets at the door.",
            ),
            leaf(
              "check-in",
              "Check-in",
              ROUTES.eventPaths.checkIn,
              TicketCheck,
              "Record attendee arrivals.",
            ),
            leaf(
              "check-out",
              "Check-out",
              ROUTES.eventPaths.checkOut,
              DoorOpen,
              "Record attendee departures.",
            ),
            leaf(
              "access-logs",
              "Access Logs",
              ROUTES.eventPaths.accessLogs,
              ClipboardList,
              "Scan and access history.",
              ADMIN_ROLES,
            ),
          ],
        ),
      ],
    },
    {
      id: "administration",
      title: "Administration",
      items: [
        leaf(
          "team",
          "Team Management",
          ROUTES.eventPaths.team,
          UserCog,
          "Workspace staff and roles.",
          ADMIN_ROLES,
        ),
        leaf(
          "subscription",
          "Subscription & Usage",
          ROUTES.eventPaths.subscription,
          SlidersHorizontal,
          "Plan and credit usage.",
          OWNER_ROLES,
        ),
        leaf(
          "reports",
          "Reports & Analytics",
          ROUTES.eventPaths.reports,
          ChartNoAxesCombined,
          "Sales and attendance analytics.",
          ADMIN_ROLES,
        ),
        leaf(
          "settings",
          "Settings",
          ROUTES.eventPaths.settings,
          Settings,
          "Organization and workspace settings.",
          OWNER_ROLES,
        ),
      ],
    },
  ],
};

const educationConfig: WorkspaceSidebarConfig = {
  defaultTitle: "Education workspace",
  defaultDescription:
    "Student activity, attendance, guardians, and authorized pickup visibility.",
  primaryAction: {
    label: "Register Student",
    href: ROUTES.educationPaths.registerStudent,
  },
  sections: [
    {
      id: "workspace",
      title: "Workspace",
      items: [
        leaf(
          "overview",
          "Overview",
          ROUTES.educationPaths.overview,
          LayoutDashboard,
          "Daily student operations snapshot.",
        ),
        group(
          "student-management",
          "Student Management",
          ROUTES.educationPaths.students,
          GraduationCap,
          "Student records and registration.",
          [
            leaf(
              "all-students",
              "All Students",
              ROUTES.educationPaths.students,
              GraduationCap,
              "Student directory.",
            ),
            leaf(
              "register-student",
              "Register Student",
              ROUTES.educationPaths.registerStudent,
              UserRoundCheck,
              "Add a new student record.",
              OPERATIONAL_ROLES,
            ),
            leaf(
              "student-profiles",
              "Student Profiles",
              ROUTES.educationPaths.studentProfiles,
              Users,
              "Detailed student profiles.",
              OPERATIONAL_ROLES,
            ),
          ],
        ),
        group(
          "guardian-management",
          "Parent & Guardian Management",
          ROUTES.educationPaths.guardians,
          Users,
          "Guardian records and student links.",
          [
            leaf(
              "all-guardians",
              "All Guardians",
              ROUTES.educationPaths.guardians,
              Users,
              "Guardian directory.",
            ),
            leaf(
              "register-guardian",
              "Register Guardian",
              ROUTES.educationPaths.registerGuardian,
              UserRoundCheck,
              "Add a parent or guardian.",
              OPERATIONAL_ROLES,
            ),
            leaf(
              "guardian-linking",
              "Student-Guardian Linking",
              ROUTES.educationPaths.guardianLinking,
              UsersRound,
              "Manage student relationships.",
              ADMIN_ROLES,
            ),
          ],
          OPERATIONAL_ROLES,
        ),
        group(
          "authorized-pickup",
          "Authorized Pickup",
          ROUTES.educationPaths.authorizedPersons,
          UserRoundCheck,
          "Pickup authorization and verification.",
          [
            leaf(
              "authorized-persons",
              "Authorized Persons",
              ROUTES.educationPaths.authorizedPersons,
              Users,
              "Approved pickup contacts.",
            ),
            leaf(
              "add-pickup-person",
              "Add Pickup Person",
              ROUTES.educationPaths.addPickupPerson,
              UserRoundCheck,
              "Authorize a new pickup contact.",
              OPERATIONAL_ROLES,
            ),
            leaf(
              "pickup-authorization",
              "Pickup Authorization",
              ROUTES.educationPaths.pickupAuthorization,
              ClipboardCheck,
              "Review pending authorization.",
              OPERATIONAL_ROLES,
              "3",
            ),
            leaf(
              "pickup-history",
              "Pickup History",
              ROUTES.educationPaths.pickupHistory,
              ClipboardList,
              "Completed pickup records.",
              ADMIN_ROLES,
            ),
          ],
          OPERATIONAL_ROLES,
        ),
        group(
          "attendance-management",
          "Attendance Management",
          ROUTES.educationPaths.dailyAttendance,
          ClipboardCheck,
          "Daily attendance and history.",
          [
            leaf(
              "daily-attendance",
              "Daily Attendance",
              ROUTES.educationPaths.dailyAttendance,
              ClipboardCheck,
              "Today's attendance register.",
            ),
            leaf(
              "attendance-history",
              "Attendance History",
              ROUTES.educationPaths.attendanceHistory,
              FileClock,
              "Historical attendance records.",
              ADMIN_ROLES,
            ),
          ],
          ALL_ROLES,
        ),
        group(
          "check-in-out",
          "Check-in / Check-out",
          ROUTES.educationPaths.checkIn,
          ScanLine,
          "Student movement and access logs.",
          [
            leaf(
              "qr-scanner",
              "QR Scanner",
              ROUTES.educationPaths.scanner,
              QrCode,
              "Scan student identification.",
            ),
            leaf(
              "student-check-in",
              "Student Check-in",
              ROUTES.educationPaths.checkIn,
              TicketCheck,
              "Record student arrival.",
            ),
            leaf(
              "student-check-out",
              "Student Check-out",
              ROUTES.educationPaths.checkOut,
              DoorOpen,
              "Confirm supervised departure.",
            ),
            leaf(
              "access-logs",
              "Access Logs",
              ROUTES.educationPaths.accessLogs,
              ClipboardList,
              "Student movement history.",
              ADMIN_ROLES,
            ),
          ],
        ),
      ],
    },
    {
      id: "administration",
      title: "Administration",
      items: [
        leaf(
          "staff",
          "Staff Management",
          ROUTES.educationPaths.staff,
          UserCog,
          "Institution staff and roles.",
          ADMIN_ROLES,
        ),
        leaf(
          "reports",
          "Reports & Analytics",
          ROUTES.educationPaths.reports,
          ChartNoAxesCombined,
          "Attendance and operations reports.",
          ADMIN_ROLES,
        ),
        leaf(
          "settings",
          "Settings",
          ROUTES.educationPaths.settings,
          Settings,
          "Institution workspace settings.",
          OWNER_ROLES,
        ),
      ],
    },
  ],
};

const churchConfig: WorkspaceSidebarConfig = {
  defaultTitle: "Church workspace",
  defaultDescription:
    "Services, registrations, members, visitors, and attendance overview.",
  primaryAction: {
    label: "Create Service",
    href: ROUTES.modules.attendance,
  },
  sections: [
    {
      id: "workspace",
      title: "Workspace",
      items: [
        leaf(
          "overview",
          "Overview",
          ROUTES.dashboard.CHURCH,
          LayoutDashboard,
          "Church activity snapshot.",
        ),
        group(
          "services",
          "Services & Gatherings",
          ROUTES.modules.attendance,
          Church,
          "Service planning and history.",
          [
            leaf(
              "all-services",
              "All Services",
              ROUTES.modules.attendance,
              Church,
              "All services and gatherings.",
            ),
            leaf(
              "create-service",
              "Create Service",
              ROUTES.modules.attendance,
              CalendarCheck,
              "Plan a new service.",
              OPERATIONAL_ROLES,
            ),
            leaf(
              "upcoming-services",
              "Upcoming Services",
              ROUTES.modules.attendance,
              CalendarDays,
              "Scheduled services.",
            ),
            leaf(
              "past-services",
              "Past Services",
              ROUTES.modules.attendance,
              FileClock,
              "Previous service history.",
              ADMIN_ROLES,
            ),
          ],
        ),
        group(
          "registrations",
          "Registration Management",
          ROUTES.modules.tickets,
          ClipboardList,
          "Service and programme registrations.",
          [
            leaf(
              "registrations",
              "Registrations",
              ROUTES.modules.tickets,
              ClipboardList,
              "Registration records.",
            ),
            leaf(
              "guest-registration",
              "Guest Registration",
              ROUTES.modules.tickets,
              UserRoundCheck,
              "Register a guest.",
              OPERATIONAL_ROLES,
            ),
          ],
        ),
        group(
          "members",
          "Members Management",
          ROUTES.modules.people,
          UsersRound,
          "Member directory and profiles.",
          [
            leaf(
              "all-members",
              "All Members",
              ROUTES.modules.people,
              UsersRound,
              "Church member directory.",
              ADMIN_ROLES,
            ),
            leaf(
              "add-member",
              "Add Member",
              ROUTES.modules.people,
              UserRoundCheck,
              "Add a church member.",
              ADMIN_ROLES,
            ),
            leaf(
              "member-profiles",
              "Member Profiles",
              ROUTES.modules.people,
              Users,
              "Detailed member records.",
              ADMIN_ROLES,
            ),
          ],
          ADMIN_ROLES,
        ),
        group(
          "visitors",
          "Visitors Management",
          ROUTES.modules.people,
          Users,
          "Visitor records and follow-up.",
          [
            leaf(
              "all-visitors",
              "All Visitors",
              ROUTES.modules.people,
              Users,
              "Visitor directory.",
            ),
            leaf(
              "first-time-visitors",
              "First-Time Visitors",
              ROUTES.modules.people,
              UserRoundCheck,
              "New visitor list.",
              OPERATIONAL_ROLES,
              "5",
            ),
            leaf(
              "visitor-follow-up",
              "Visitor Follow-up",
              ROUTES.modules.people,
              ClipboardList,
              "Follow-up tasks.",
              OPERATIONAL_ROLES,
            ),
          ],
        ),
        group(
          "attendance-management",
          "Attendance Management",
          ROUTES.modules.attendance,
          ClipboardCheck,
          "Service attendance records and trends.",
          [
            leaf(
              "attendance-records",
              "Attendance Records",
              ROUTES.modules.attendance,
              ClipboardCheck,
              "Attendance by service.",
            ),
            leaf(
              "attendance-history",
              "Attendance History",
              ROUTES.modules.attendance,
              FileClock,
              "Historical attendance.",
              ADMIN_ROLES,
            ),
          ],
          ALL_ROLES,
        ),
        group(
          "check-in-access",
          "Check-in / Access",
          ROUTES.modules.attendance,
          QrCode,
          "Member and visitor entry operations.",
          [
            leaf(
              "qr-scanner",
              "QR Scanner",
              ROUTES.modules.attendance,
              QrCode,
              "Scan check-in codes.",
            ),
            leaf(
              "member-check-in",
              "Member Check-in",
              ROUTES.modules.attendance,
              TicketCheck,
              "Record member attendance.",
            ),
            leaf(
              "visitor-check-in",
              "Visitor Check-in",
              ROUTES.modules.attendance,
              UserRoundCheck,
              "Welcome and record visitors.",
            ),
            leaf(
              "access-logs",
              "Access Logs",
              ROUTES.modules.attendance,
              ClipboardList,
              "Check-in history.",
              ADMIN_ROLES,
            ),
          ],
        ),
      ],
    },
    {
      id: "administration",
      title: "Administration",
      items: [
        leaf(
          "team",
          "Team Management",
          ROUTES.modules.staff,
          UserCog,
          "Church team and roles.",
          ADMIN_ROLES,
        ),
        leaf(
          "reports",
          "Reports & Analytics",
          ROUTES.modules.reports,
          ChartNoAxesCombined,
          "Attendance and registration analytics.",
          ADMIN_ROLES,
        ),
        leaf(
          "settings",
          "Settings",
          ROUTES.modules.settings,
          Settings,
          "Church workspace settings.",
          OWNER_ROLES,
        ),
      ],
    },
  ],
};

const recreationConfig: WorkspaceSidebarConfig = {
  defaultTitle: "Recreation workspace",
  defaultDescription:
    "Visitor bookings, admissions, facilities, sessions, and daily operations.",
  primaryAction: {
    label: "Create Booking",
    href: ROUTES.modules.tickets,
  },
  sections: [
    {
      id: "workspace",
      title: "Workspace",
      items: [
        leaf(
          "overview",
          "Overview",
          ROUTES.dashboard.RECREATION,
          LayoutDashboard,
          "Daily operations snapshot.",
        ),
        group(
          "facilities",
          "Facility Management",
          ROUTES.modules.reports,
          Building,
          "Facilities and operating status.",
          [
            leaf(
              "all-facilities",
              "All Facilities",
              ROUTES.modules.reports,
              Building,
              "Facility directory.",
              ADMIN_ROLES,
            ),
            leaf(
              "add-facility",
              "Add Facility",
              ROUTES.modules.reports,
              CalendarCheck,
              "Add a new facility.",
              ADMIN_ROLES,
            ),
            leaf(
              "facility-details",
              "Facility Details",
              ROUTES.modules.reports,
              SlidersHorizontal,
              "Capacity and configuration.",
              ADMIN_ROLES,
            ),
          ],
          ADMIN_ROLES,
        ),
        group(
          "attractions",
          "Attractions & Activities",
          ROUTES.modules.people,
          Trees,
          "Attractions, activities, and categories.",
          [
            leaf(
              "all-attractions",
              "All Attractions",
              ROUTES.modules.people,
              Trees,
              "Attraction directory.",
              ADMIN_ROLES,
            ),
            leaf(
              "add-attraction",
              "Add Attraction",
              ROUTES.modules.people,
              CalendarCheck,
              "Add a new attraction.",
              ADMIN_ROLES,
            ),
            leaf(
              "activity-categories",
              "Activity Categories",
              ROUTES.modules.people,
              ClipboardList,
              "Group activities by category.",
              ADMIN_ROLES,
            ),
          ],
          ADMIN_ROLES,
        ),
        group(
          "sessions",
          "Sessions & Scheduling",
          ROUTES.modules.attendance,
          CalendarCheck,
          "Sessions, time slots, and capacity.",
          [
            leaf(
              "all-sessions",
              "All Sessions",
              ROUTES.modules.attendance,
              CalendarCheck,
              "Scheduled sessions.",
            ),
            leaf(
              "create-session",
              "Create Session",
              ROUTES.modules.attendance,
              CalendarDays,
              "Schedule a new session.",
              OPERATIONAL_ROLES,
            ),
            leaf(
              "time-slots",
              "Time Slots",
              ROUTES.modules.attendance,
              FileClock,
              "Available time slots.",
              OPERATIONAL_ROLES,
            ),
            leaf(
              "capacity-management",
              "Capacity Management",
              ROUTES.modules.attendance,
              SlidersHorizontal,
              "Monitor session capacity.",
              ADMIN_ROLES,
            ),
          ],
        ),
        group(
          "admissions",
          "Ticket & Admission Management",
          ROUTES.modules.tickets,
          TicketPercent,
          "Passes, pricing, and admission types.",
          [
            leaf(
              "ticket-types",
              "Ticket Types",
              ROUTES.modules.tickets,
              Ticket,
              "Available ticket types.",
            ),
            leaf(
              "admission-pricing",
              "Admission Pricing",
              ROUTES.modules.tickets,
              TicketPercent,
              "Pricing configuration.",
              ADMIN_ROLES,
            ),
            leaf(
              "day-passes",
              "Day Passes",
              ROUTES.modules.tickets,
              TicketCheck,
              "Single-day admission passes.",
              OPERATIONAL_ROLES,
            ),
            leaf(
              "group-passes",
              "Group Passes",
              ROUTES.modules.tickets,
              UsersRound,
              "Group admission passes.",
              OPERATIONAL_ROLES,
            ),
          ],
          OPERATIONAL_ROLES,
        ),
        group(
          "bookings",
          "Booking Management",
          ROUTES.modules.tickets,
          ClipboardList,
          "Reservations and cancellations.",
          [
            leaf(
              "all-bookings",
              "All Bookings",
              ROUTES.modules.tickets,
              ClipboardList,
              "Booking records.",
            ),
            leaf(
              "reservations",
              "Reservations",
              ROUTES.modules.tickets,
              CalendarCheck,
              "Upcoming reservations.",
            ),
            leaf(
              "cancellations",
              "Cancellations",
              ROUTES.modules.tickets,
              DoorOpen,
              "Cancelled bookings.",
              ADMIN_ROLES,
            ),
          ],
        ),
        group(
          "visitors",
          "Visitor Management",
          ROUTES.modules.people,
          Users,
          "Visitor records and history.",
          [
            leaf(
              "all-visitors",
              "All Visitors",
              ROUTES.modules.people,
              Users,
              "Visitor directory.",
            ),
            leaf(
              "visitor-profiles",
              "Visitor Profiles",
              ROUTES.modules.people,
              UserRoundCheck,
              "Detailed visitor records.",
              OPERATIONAL_ROLES,
            ),
            leaf(
              "visitor-history",
              "Visitor History",
              ROUTES.modules.people,
              FileClock,
              "Past visits and admissions.",
              ADMIN_ROLES,
            ),
          ],
          ALL_ROLES,
        ),
        group(
          "access-control",
          "Access Control",
          ROUTES.modules.attendance,
          ScanLine,
          "Entry validation and visitor movement.",
          [
            leaf(
              "qr-scanner",
              "QR Scanner",
              ROUTES.modules.attendance,
              QrCode,
              "Scan admission codes.",
            ),
            leaf(
              "entry-validation",
              "Entry Validation",
              ROUTES.modules.attendance,
              ScanLine,
              "Validate admission at entry.",
            ),
            leaf(
              "check-in",
              "Check-in",
              ROUTES.modules.attendance,
              TicketCheck,
              "Record visitor arrival.",
            ),
            leaf(
              "check-out",
              "Check-out",
              ROUTES.modules.attendance,
              DoorOpen,
              "Record visitor departure.",
            ),
            leaf(
              "access-logs",
              "Access Logs",
              ROUTES.modules.attendance,
              ClipboardList,
              "Entry and exit history.",
              ADMIN_ROLES,
            ),
          ],
        ),
      ],
    },
    {
      id: "administration",
      title: "Administration",
      items: [
        leaf(
          "team",
          "Team Management",
          ROUTES.modules.staff,
          UserCog,
          "Park operations team and roles.",
          ADMIN_ROLES,
        ),
        leaf(
          "reports",
          "Reports & Analytics",
          ROUTES.modules.reports,
          ChartNoAxesCombined,
          "Admissions and booking analytics.",
          ADMIN_ROLES,
        ),
        leaf(
          "settings",
          "Settings",
          ROUTES.modules.settings,
          Settings,
          "Recreation workspace settings.",
          OWNER_ROLES,
        ),
      ],
    },
  ],
};

/** One configuration map used by the shared sidebar, breadcrumbs, and search. */
export const workspaceSidebarConfigs: Record<Industry, WorkspaceSidebarConfig> = {
  EVENTS: eventsConfig,
  EDUCATION: educationConfig,
  CHURCH: churchConfig,
  RECREATION: recreationConfig,
};

/** Frontend-only visibility filter. Backend authorization is still required. */
export function isWorkspaceNavigationItemVisible(
  item: WorkspaceNavigationItem,
  visibility: WorkspaceNavigationVisibility,
): boolean {
  const rolesAllowed =
    !item.roles?.length ||
    (visibility.role !== null && item.roles.includes(visibility.role));

  const permissionsAllowed =
    !item.permissions?.length ||
    item.permissions.some((permission) =>
      visibility.permissions?.includes(permission),
    );

  return rolesAllowed && permissionsAllowed;
}

export function filterWorkspaceNavigation(
  sections: WorkspaceNavigationSection[],
  visibility: WorkspaceNavigationVisibility,
): WorkspaceNavigationSection[] {
  return sections
    .map((section) => ({
      ...section,
      items: section.items
        .filter((item) => isWorkspaceNavigationItemVisible(item, visibility))
        .map((item) =>
          item.children
            ? {
                ...item,
                children: item.children.filter((child) =>
                  isWorkspaceNavigationItemVisible(child, visibility),
                ),
              }
            : item,
        )
        .filter((item) => !item.children || item.children.length > 0),
    }))
    .filter((section) => section.items.length > 0);
}

export function flattenWorkspaceNavigation(
  sections: WorkspaceNavigationSection[],
): WorkspaceNavigationItem[] {
  return sections.flatMap((section) =>
    section.items.flatMap((item) => [
      item,
      ...(item.children ? flattenWorkspaceNavigation([{ ...section, items: item.children }]) : []),
    ]),
  );
}

export function findWorkspaceNavigationItem(
  config: WorkspaceSidebarConfig,
  pathname: string,
): WorkspaceNavigationItem | undefined {
  const items = flattenWorkspaceNavigation(config.sections);
  const exactLeaf = items.find(
    (item) => item.href === pathname && !item.children?.length,
  );

  if (exactLeaf) return exactLeaf;

  const exact = items.find((item) => item.href === pathname);
  if (exact) return exact;

  return items
    .filter((item) => pathname.startsWith(`${item.href}/`))
    .sort((first, second) => second.href.length - first.href.length)[0];
}

function formatSegment(value: string): string {
  return value
    .replace(/-/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

/**
 * Shared module routes are intentionally generic. Without this map the first
 * matching industry leaf (for example "QR Scanner") would become the page title
 * for every workspace on /dashboard/attendance.
 */
const sharedModuleMeta: Record<
  string,
  { title: string; description: string }
> = {
  tickets: {
    title: "Tickets",
    description: "Ticket management placeholder shared by every industry workspace.",
  },
  attendance: {
    title: "Attendance",
    description: "Attendance and check-in placeholder shared by every industry workspace.",
  },
  people: {
    title: "People",
    description: "People directory placeholder shared by every industry workspace.",
  },
  staff: {
    title: "Staff",
    description: "Team management placeholder shared by every industry workspace.",
  },
  reports: {
    title: "Reports & Analytics",
    description: "Reporting placeholder shared by every industry workspace.",
  },
  settings: {
    title: "Settings",
    description: "Workspace settings placeholder shared by every industry workspace.",
  },
};

export function getWorkspacePageMeta(
  config: WorkspaceSidebarConfig,
  pathname: string,
): { title: string; description: string } {
  const parts = pathname.split("/").filter(Boolean);

  if (
    parts.length === 2 &&
    parts[0] === "dashboard" &&
    sharedModuleMeta[parts[1]]
  ) {
    return sharedModuleMeta[parts[1]];
  }

  const item = findWorkspaceNavigationItem(config, pathname);

  if (item) {
    return {
      title: item.label,
      description: item.description ?? config.defaultDescription,
    };
  }

  const last = parts[parts.length - 1];

  return {
    title: last ? formatSegment(last) : config.defaultTitle,
    description: config.defaultDescription,
  };
}
