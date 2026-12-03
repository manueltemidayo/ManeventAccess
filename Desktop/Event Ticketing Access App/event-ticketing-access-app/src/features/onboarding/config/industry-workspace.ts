import type { SelectOption } from "@/types/ui";
import type { Industry } from "@/types/workspace.types";
import type { WorkspaceDetails } from "@/types/onboarding.types";
import {
  churchTypes,
  currencies,
  countries,
  eventOrganizationTypes,
  facilityTypes,
  institutionTypes,
  timeZones,
} from "@/config/options";

export type WorkspaceFieldConfig = {
  key: keyof WorkspaceDetails;
  label: string;
  kind: "text" | "email" | "tel" | "select" | "slug";
  options?: SelectOption[];
  required?: boolean;
  placeholder?: string;
};

export type IndustryWorkspaceConfig = {
  heading: string;
  description: string;
  fields: WorkspaceFieldConfig[];
};

const contactFields: WorkspaceFieldConfig[] = [
  {
    key: "contactEmail",
    label: "Contact Email",
    kind: "email",
    required: true,
  },
  { key: "phone", label: "Phone Number", kind: "tel", required: true },
  {
    key: "country",
    label: "Country",
    kind: "select",
    options: countries,
    required: true,
  },
  {
    key: "timeZone",
    label: "Time Zone",
    kind: "select",
    options: timeZones,
    required: true,
  },
];

export const industryWorkspaceConfig: Record<Industry, IndustryWorkspaceConfig> = {
  EVENTS: {
    heading: "Set up your events workspace",
    description:
      "Configure ticketing, registration, and access tools for your events organization.",
    fields: [
      { key: "name", label: "Workspace Name", kind: "text", required: true },
      {
        key: "organizationType",
        label: "Event Organization Type",
        kind: "select",
        options: eventOrganizationTypes,
        required: true,
      },
      ...contactFields,
      {
        key: "currency",
        label: "Preferred Currency",
        kind: "select",
        options: currencies,
        required: true,
      },
      {
        key: "slug",
        label: "Workspace URL / slug",
        kind: "slug",
        required: true,
        placeholder: "your-workspace",
      },
    ],
  },
  EDUCATION: {
    heading: "Set up your education workspace",
    description:
      "Prepare your institution workspace for students, guardians, attendance, and check-ins.",
    fields: [
      { key: "name", label: "Workspace Name", kind: "text", required: true },
      {
        key: "institutionType",
        label: "Institution Type",
        kind: "select",
        options: institutionTypes,
        required: true,
      },
      {
        key: "institutionLocation",
        label: "Institution Location",
        kind: "text",
        required: true,
      },
      ...contactFields,
      {
        key: "academicSession",
        label: "Academic Session (optional)",
        kind: "text",
        placeholder: "2026/2027",
      },
    ],
  },
  CHURCH: {
    heading: "Set up your church workspace",
    description:
      "Set up services, registrations, attendance, and member coordination for your church.",
    fields: [
      { key: "name", label: "Workspace Name", kind: "text", required: true },
      {
        key: "churchType",
        label: "Church / Organization Type",
        kind: "select",
        options: churchTypes,
        required: true,
      },
      {
        key: "branchLocation",
        label: "Main Branch / Location",
        kind: "text",
        required: true,
      },
      ...contactFields,
      {
        key: "website",
        label: "Website (optional)",
        kind: "text",
        placeholder: "https://yourchurch.org",
      },
    ],
  },
  RECREATION: {
    heading: "Set up your recreation workspace",
    description:
      "Configure visitor bookings, admission passes, sessions, and facility access.",
    fields: [
      { key: "name", label: "Workspace Name", kind: "text", required: true },
      {
        key: "facilityType",
        label: "Facility Type",
        kind: "select",
        options: facilityTypes,
        required: true,
      },
      {
        key: "facilityLocation",
        label: "Main Facility Location",
        kind: "text",
        required: true,
      },
      ...contactFields,
      {
        key: "operatingHours",
        label: "Operating Hours (optional)",
        kind: "text",
        placeholder: "Mon–Sun, 9:00 AM – 6:00 PM",
      },
    ],
  },
};
