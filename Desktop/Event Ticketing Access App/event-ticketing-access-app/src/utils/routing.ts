import type { Industry } from "@/types/workspace.types";

/** Centralized route constants so navigation stays consistent across features. */
export const ROUTES = {
  home: "/",
  signIn: "/auth/sign-in",
  signUp: "/auth/sign-up",
  forgotPassword: "/auth/forgot-password",
  accountType: "/onboarding/account-type",
  profile: "/onboarding/profile",
  organization: "/onboarding/organization",
  industry: "/onboarding/industry",
  onboarding: {
    EVENTS: "/onboarding/events",
    EDUCATION: "/onboarding/education",
    CHURCH: "/onboarding/church",
    RECREATION: "/onboarding/recreation",
  } satisfies Record<Industry, string>,
  review: "/onboarding/review",
  success: "/onboarding/success",
  workspaces: "/workspaces",
  workspaceCreate: "/workspaces/create",
  workspaceJoin: "/workspaces/join",
  dashboard: {
    EVENTS: "/dashboard/events",
    EDUCATION: "/dashboard/education",
    CHURCH: "/dashboard/church",
    RECREATION: "/dashboard/recreation",
  } satisfies Record<Industry, string>,
  eventPaths: {
    overview: "/dashboard/events",
    all: "/dashboard/events/all",
    create: "/dashboard/events/create",
    drafts: "/dashboard/events/drafts",
    published: "/dashboard/events/published",
    past: "/dashboard/events/past",
    tickets: "/dashboard/events/tickets",
    ticketTypes: "/dashboard/events/tickets/types",
    ticketInventory: "/dashboard/events/tickets/inventory",
    orders: "/dashboard/events/orders",
    transactions: "/dashboard/events/orders/transactions",
    attendees: "/dashboard/events/attendees",
    guestList: "/dashboard/events/attendees/guest-list",
    accessControl: "/dashboard/events/access-control",
    scanner: "/dashboard/events/access-control/scanner",
    checkIn: "/dashboard/events/access-control/check-in",
    checkOut: "/dashboard/events/access-control/check-out",
    accessLogs: "/dashboard/events/access-control/logs",
    team: "/dashboard/events/team",
    subscription: "/dashboard/events/subscription",
    reports: "/dashboard/events/reports",
    settings: "/dashboard/events/settings",
  },
  educationPaths: {
    overview: "/dashboard/education",
    students: "/dashboard/education/students",
    registerStudent: "/dashboard/education/students/register",
    studentProfiles: "/dashboard/education/students/profiles",
    guardians: "/dashboard/education/guardians",
    registerGuardian: "/dashboard/education/guardians/register",
    guardianLinking: "/dashboard/education/guardians/linking",
    authorizedPersons: "/dashboard/education/pickup/authorized-persons",
    addPickupPerson: "/dashboard/education/pickup/authorized-persons/add",
    pickupAuthorization: "/dashboard/education/pickup/authorization",
    pickupHistory: "/dashboard/education/pickup/history",
    dailyAttendance: "/dashboard/education/attendance/daily",
    attendanceHistory: "/dashboard/education/attendance/history",
    scanner: "/dashboard/education/check-in-out/scanner",
    checkIn: "/dashboard/education/check-in-out/check-in",
    checkOut: "/dashboard/education/check-in-out/check-out",
    accessLogs: "/dashboard/education/check-in-out/logs",
    staff: "/dashboard/education/staff",
    reports: "/dashboard/education/reports",
    settings: "/dashboard/education/settings",
  },
  modules: {
    overview: "/dashboard",
    tickets: "/dashboard/tickets",
    attendance: "/dashboard/attendance",
    people: "/dashboard/people",
    staff: "/dashboard/staff",
    reports: "/dashboard/reports",
    settings: "/dashboard/settings",
  },
} as const;

export function dashboardRouteForIndustry(industry: Industry): string {
  return ROUTES.dashboard[industry];
}

/**
 * Dashboard URLs use lowercase segments while the industry enum is uppercase.
 * Keep an explicit map so route resolution cannot silently fall back to a
 * default industry.
 */
const industryByDashboardSegment: Record<string, Industry> = {
  events: "EVENTS",
  education: "EDUCATION",
  church: "CHURCH",
  recreation: "RECREATION",
};

/** Resolves the industry represented by a dashboard URL segment. */
export function industryFromDashboardPath(pathname: string): Industry | null {
  const segment = pathname.split("/").filter(Boolean)[1];
  return segment ? industryByDashboardSegment[segment] ?? null : null;
}

export function onboardingRouteForIndustry(industry: Industry): string {
  return ROUTES.onboarding[industry];
}

export function emailQueryRoute(route: string, email: string): string {
  const query = new URLSearchParams({ email: email.trim() }).toString();
  return `${route}?${query}`;
}

/** Normalizes a Next.js `searchParams` value to a single string. */
export function firstQueryValue(
  value: string | string[] | undefined,
): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}
