import type { Industry } from "@/types/workspace.types";

export type IndustryInfo = {
  value: Industry;
  label: string;
  shortLabel: string;
  description: string;
  icon: "ticket" | "education" | "church" | "recreation";
};

export const industries: IndustryInfo[] = [
  {
    value: "EVENTS",
    label: "Events & Entertainment",
    shortLabel: "Events",
    description:
      "Create events, manage ticket sales, register attendees, and control entry with QR-based ticket validation.",
    icon: "ticket",
  },
  {
    value: "EDUCATION",
    label: "Education",
    shortLabel: "Education",
    description:
      "Manage students, guardians, attendance, student identification, and authorized pickup.",
    icon: "education",
  },
  {
    value: "CHURCH",
    label: "Churches & Religious Organizations",
    shortLabel: "Church",
    description:
      "Organize services, manage registrations, track attendance, and coordinate members and visitors.",
    icon: "church",
  },
  {
    value: "RECREATION",
    label: "Recreation & Parks",
    shortLabel: "Recreation",
    description:
      "Manage visitor bookings, admission passes, recreational sessions, and facility access.",
    icon: "recreation",
  },
];

export function industryInfo(value: Industry): IndustryInfo {
  return industries.find((industry) => industry.value === value) ?? industries[0];
}
