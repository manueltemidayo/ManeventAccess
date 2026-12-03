"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Construction,
  GraduationCap,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  AppCard,
  PrimaryButton,
  SecondaryButton,
  StatusBadge,
} from "@/components/ui";
import { ROUTES } from "@/utils/routing";

export type EducationModulePlaceholderProps = {
  title: string;
  description: string;
  pathname: string;
};

const sectionLabels: Record<string, string> = {
  students: "Student Management",
  "students/register": "Registration",
  "students/profiles": "Student Profiles",
  guardians: "Parent & Guardian Management",
  "guardians/register": "Registration",
  "guardians/linking": "Guardian Linking",
  pickup: "Authorized Pickup",
  "pickup/authorized-persons": "Authorized Persons",
  "pickup/authorized-persons/add": "Add Pickup Person",
  "pickup/authorization": "Pickup Authorization",
  "pickup/history": "Pickup History",
  attendance: "Attendance Management",
  "attendance/daily": "Daily Attendance",
  "attendance/history": "Attendance History",
  "check-in-out": "Check-in / Check-out",
  "check-in-out/scanner": "QR Scanner",
  "check-in-out/check-in": "Student Check-in",
  "check-in-out/check-out": "Student Check-out",
  "check-in-out/logs": "Access Logs",
  staff: "Staff Management",
  reports: "Reports & Analytics",
  settings: "Workspace Settings",
};

const plannedBySection: Record<string, string[]> = {
  students: [
    "Searchable student directory with class and guardian filters.",
    "Student profiles with attendance and pickup history.",
    "Registration checks for duplicates and missing documents.",
  ],
  guardians: [
    "Guardian directory linked to every student record.",
    "Relationship, contact, and ID document tracking.",
    "Guided student-guardian linking with review steps.",
  ],
  pickup: [
    "Verify guardian identity before releasing a student.",
    "Track pickup codes, approvals, and denied attempts.",
    "Complete history of every authorized handover.",
  ],
  attendance: [
    "Daily registers with present, late, and absent states.",
    "Class-level attendance trends and follow-up lists.",
    "Historical reports with exportable attendance records.",
  ],
  "check-in-out": [
    "QR scanning with immediate student identity feedback.",
    "Gate-level check-in and supervised check-out.",
    "Searchable movement logs for safeguarding reviews.",
  ],
  staff: [
    "Invite institution staff with role-based permissions.",
    "Assign class and gate responsibilities.",
    "Review pending invitations and access changes.",
  ],
  reports: [
    "Attendance trends by grade, class, and student.",
    "Pickup verification and unauthorized attempt reports.",
    "Scheduled exports for leadership and compliance.",
  ],
  settings: [
    "Institution profile and branded student IDs.",
    "Academic calendar, grade groups, and gate setup.",
    "Notification preferences for guardians and staff.",
  ],
};

function sectionKeyFromPath(pathname: string): { key: string; root: string } {
  const parts = pathname.split("/").filter(Boolean);
  const root = parts[2] ?? "students";

  return { key: parts.slice(2).join("/") || root, root };
}

/** Visual-only destination for Education modules that arrive in later phases. */
export function EducationModulePlaceholder({
  title,
  description,
  pathname,
}: EducationModulePlaceholderProps) {
  const { key, root } = sectionKeyFromPath(pathname);
  const sectionLabel = sectionLabels[key] ?? title;
  const planned = plannedBySection[root] ?? [
    "This module is queued for a later build phase.",
    "Its data model and safeguarding workflow are being finalised.",
    "Sample workspace navigation is already wired up.",
  ];

  return (
    <Stack spacing={3}>
      <Stack spacing={1}>
        <Stack
          direction="row"
          spacing={1}
          sx={{ alignItems: "center", flexWrap: "wrap" }}
        >
          <StatusBadge label="Module preview" tone="info" size="small" />
          <StatusBadge label="Sample data" tone="neutral" size="small" />
        </Stack>
        <Typography variant="h3" component="h2">
          {title}
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ maxWidth: 720 }}
        >
          {description}
        </Typography>
      </Stack>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "minmax(0, 2fr) minmax(0, 1fr)",
          },
          gap: 2,
          alignItems: "stretch",
        }}
      >
        <AppCard
          title="What this module will include"
          subtitle={`Planned capabilities for ${sectionLabel.toLowerCase()}.`}
          actions={<GraduationCap size={20} aria-hidden />}
        >
          <Stack spacing={1.5}>
            {planned.map((capability) => (
              <Stack
                key={capability}
                direction="row"
                spacing={1.25}
                sx={{ alignItems: "flex-start" }}
              >
                <Box
                  aria-hidden
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 24,
                    height: 24,
                    flexShrink: 0,
                    borderRadius: "50%",
                    backgroundColor: "primary.light",
                    color: "primary.dark",
                  }}
                >
                  <CheckCircle2 size={15} />
                </Box>
                <Typography variant="body2" sx={{ pt: 0.25 }}>
                  {capability}
                </Typography>
              </Stack>
            ))}
          </Stack>
        </AppCard>

        <AppCard
          title="Phase status"
          subtitle="Where the Education workspace stands."
        >
          <Stack spacing={2}>
            <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
              <Box
                aria-hidden
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  backgroundColor: "success.light",
                  color: "success.dark",
                }}
              >
                <Sparkles size={20} />
              </Box>
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                  Overview is live
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Students, attendance, check-ins, and pickups.
                </Typography>
              </Box>
            </Stack>

            <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
              <Box
                aria-hidden
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  backgroundColor: "warning.light",
                  color: "warning.dark",
                }}
              >
                <Construction size={20} />
              </Box>
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                  {sectionLabel} is next
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Full workflows are planned for a later phase.
                </Typography>
              </Box>
            </Stack>

            <Box
              sx={{
                p: 1.5,
                borderRadius: 2,
                backgroundColor: "background.default",
                border: 1,
                borderColor: "divider",
              }}
            >
              <Typography variant="caption" color="text.secondary">
                Navigation is fully wired so you can preview every destination
                now. No student records, attendance states, or pickup approvals
                are changed in this build.
              </Typography>
            </Box>
          </Stack>
        </AppCard>
      </Box>

      <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
        <PrimaryButton
          component={Link}
          href={ROUTES.educationPaths.overview}
          startIcon={<ArrowLeft size={17} />}
        >
          Back to overview
        </PrimaryButton>
        <SecondaryButton
          component={Link}
          href={ROUTES.educationPaths.students}
          startIcon={<ClipboardCheck size={17} />}
        >
          Browse students
        </SecondaryButton>
        <SecondaryButton
          component={Link}
          href={ROUTES.educationPaths.authorizedPersons}
          startIcon={<ShieldCheck size={17} />}
        >
          Authorized persons
        </SecondaryButton>
        <SecondaryButton
          component={Link}
          href={ROUTES.educationPaths.reports}
          startIcon={<Compass size={17} />}
        >
          Open reports
        </SecondaryButton>
      </Stack>
    </Stack>
  );
}
