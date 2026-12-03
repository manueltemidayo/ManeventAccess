import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { AppCard } from "@/components/ui";
import { industryInfo } from "@/config/industries";
import type { Industry } from "@/types/workspace.types";

export type IndustryDashboardPlaceholderProps = {
  industry: Industry;
};

const plannedModules: Record<Industry, string[]> = {
  EVENTS: [
    "Event setup",
    "Ticketing",
    "Registration",
    "QR check-in",
    "Attendance",
    "Reports",
  ],
  EDUCATION: [
    "Students",
    "Guardians",
    "Attendance",
    "Student ID",
    "Authorized pickup",
    "Reports",
  ],
  CHURCH: [
    "Services",
    "Registrations",
    "Attendance",
    "Members",
    "Visitors",
    "Reports",
  ],
  RECREATION: [
    "Bookings",
    "Admission passes",
    "Sessions",
    "Facility access",
    "Visitors",
    "Reports",
  ],
};

/** Lightweight destination that proves industry routing works after setup. */
export function IndustryDashboardPlaceholder({
  industry,
}: IndustryDashboardPlaceholderProps) {
  const info = industryInfo(industry);

  return (
    <Stack spacing={3}>
      <Typography variant="body2" color="text.secondary">
        {info.description}
      </Typography>

      <Alert severity="info">
        This is the destination for the selected industry. Workspace creation,
        selection, and navigation are live; module features are intentionally
        out of scope for this phase.
      </Alert>

      <AppCard
        title="Modules planned for this workspace"
        subtitle="Labels only — no data or workflows are implemented yet."
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(2, minmax(0, 1fr))",
              sm: "repeat(3, minmax(0, 1fr))",
            },
            gap: 1.25,
          }}
        >
          {plannedModules[industry].map((module) => (
            <Box
              key={module}
              sx={{
                p: 1.5,
                borderRadius: 2,
                backgroundColor: "background.default",
                border: "1px solid",
                borderColor: "divider",
              }}
            >
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {module}
              </Typography>
            </Box>
          ))}
        </Box>
      </AppCard>

      <AppCard title="Prototype note" subtitle="Local browser data only">
        <Typography variant="body2" color="text.secondary">
          Workspaces and memberships created in this phase are stored in your
          browser. They are for flow testing only and are not secure server-side
          records.
        </Typography>
      </AppCard>
    </Stack>
  );
}
