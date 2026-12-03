import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { AppCard } from "@/components/ui";

export type DashboardModulePlaceholderProps = {
  title: string;
};

/**
 * Generic placeholder for future module routes.
 *
 * It proves that navigation and active states work without pretending the
 * module itself has been built.
 */
export function DashboardModulePlaceholder({
  title,
}: DashboardModulePlaceholderProps) {
  return (
    <Stack spacing={3}>
      <Typography variant="body2" color="text.secondary">
        This route exists to demonstrate the shared dashboard layout and active
        navigation state. Module functionality will be added in a later phase.
      </Typography>

      <Alert severity="info">
        Placeholder page only — no {title.toLowerCase()} data or features are
        implemented in this phase.
      </Alert>

      <AppCard title="Layout check" subtitle="Shared shell is active on this route.">
        <Typography variant="body2" color="text.secondary">
          Use the sidebar to navigate, collapse it on desktop, or open the mobile
          drawer at a narrow viewport. The header and breadcrumbs stay consistent.
        </Typography>
      </AppCard>
    </Stack>
  );
}
