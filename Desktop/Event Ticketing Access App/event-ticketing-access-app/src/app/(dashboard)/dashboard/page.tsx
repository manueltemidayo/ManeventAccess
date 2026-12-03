import type { Metadata } from "next";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ClipboardCheck, Ticket, UsersRound } from "lucide-react";
import { AppCard, StatisticCard } from "@/components/ui";

export const metadata: Metadata = {
  title: "Dashboard overview",
};

/** Temporary overview page used to demonstrate the shared dashboard layout. */
export default function DashboardOverviewPage() {
  return (
    <Stack spacing={3}>
      <Typography variant="body2" color="text.secondary">
        A temporary page for testing the shared SaaS dashboard shell.
      </Typography>

      <Alert severity="info">
        Demo data only: the numbers below are static layout samples, not real
        platform records.
      </Alert>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            lg: "repeat(3, minmax(0, 1fr))",
          },
          gap: 2,
        }}
      >
        <StatisticCard
          label="Demo events"
          value="12"
          change="Static sample value"
          icon={<Ticket size={20} />}
          tone="primary"
        />
        <StatisticCard
          label="Demo attendance"
          value="87%"
          change="Static sample value"
          icon={<ClipboardCheck size={20} />}
          tone="success"
        />
        <StatisticCard
          label="Demo people"
          value="346"
          change="Static sample value"
          icon={<UsersRound size={20} />}
          tone="info"
        />
      </Box>

      <AppCard
        title="Test the layout"
        subtitle="This card checks the shared content container and surface styling."
      >
        <Typography variant="body2" color="text.secondary">
          Click sidebar items to test client-side navigation and active states.
          Collapse the sidebar on desktop, or narrow the browser to test the
          mobile drawer.
        </Typography>
      </AppCard>
    </Stack>
  );
}
