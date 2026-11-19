"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { CheckCircle2, Ticket, UsersRound } from "lucide-react";
import {
  AppCard,
  AppPagination,
  DataTable,
  StatisticCard,
  StatusBadge,
  UserAvatar,
  UserAvatarGroup,
} from "@/components/ui";
import type { DataTableColumn, SemanticTone } from "@/types/ui";
import { ShowcaseSection } from "../ShowcaseSection";

type DemoRow = {
  id: string;
  name: string;
  role: string;
  status: string;
  tone: SemanticTone;
};

// Static showcase data only. These are not real people or records.
const demoRows: DemoRow[] = [
  { id: "DEMO-001", name: "Alex Demo", role: "Coordinator", status: "Active", tone: "success" },
  { id: "DEMO-002", name: "Blair Sample", role: "Reviewer", status: "Pending", tone: "warning" },
  { id: "DEMO-003", name: "Casey Example", role: "Observer", status: "Inactive", tone: "neutral" },
  { id: "DEMO-004", name: "Devon Placeholder", role: "Coordinator", status: "Blocked", tone: "error" },
];

const demoColumns: DataTableColumn<DemoRow>[] = [
  {
    id: "name",
    header: "Demo name",
    minWidth: 220,
    accessor: (row) => (
      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
        <UserAvatar name={row.name} size="small" />
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {row.name}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {row.id}
          </Typography>
        </Box>
      </Stack>
    ),
  },
  {
    id: "role",
    header: "Demo role",
    accessor: (row) => row.role,
  },
  {
    id: "status",
    header: "Status",
    accessor: (row) => <StatusBadge label={row.status} tone={row.tone} size="small" />,
  },
];

export function DataDisplaySection() {
  const [page, setPage] = useState(1);

  return (
    <ShowcaseSection
      title="Data display"
      description="Cards, badges, avatars, tables, and pagination using shared visual rules."
    >
      <Stack spacing={2.5}>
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
            label="Demo metric"
            value="1,248"
            change="Static sample value"
            icon={<Ticket size={20} />}
            tone="primary"
          />
          <StatisticCard
            label="Demo people"
            value="42"
            change="Illustrative count"
            icon={<UsersRound size={20} />}
            tone="info"
          />
          <StatisticCard
            label="Demo completion"
            value="93%"
            change="Illustrative percentage"
            icon={<CheckCircle2 size={20} />}
            tone="success"
          />
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
            gap: 2,
          }}
        >
          <AppCard title="Status badges" subtitle="Semantic tones stay consistent everywhere.">
            <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1 }}>
              <StatusBadge label="Active" tone="success" icon={<CheckCircle2 size={14} />} />
              <StatusBadge label="Pending" tone="warning" />
              <StatusBadge label="Blocked" tone="error" />
              <StatusBadge label="Info" tone="info" />
              <StatusBadge label="Neutral" tone="neutral" />
            </Stack>
          </AppCard>

          <AppCard title="Avatars" subtitle="Initials are generated from the supplied name.">
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
              <UserAvatar name="Alex Demo" />
              <UserAvatarGroup max={3}>
                {demoRows.map((row) => (
                  <UserAvatar key={row.id} name={row.name} size="small" />
                ))}
              </UserAvatarGroup>
            </Stack>
          </AppCard>
        </Box>

        <AppCard
          title="Data table"
          subtitle="Generic columns and rows; no feature-specific table code."
          padded={false}
        >
          <DataTable
            columns={demoColumns}
            rows={demoRows}
            rowKey={(row) => row.id}
            caption="Static demo data — not real records."
          />
        </AppCard>

        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <AppPagination page={page} count={5} onChange={setPage} size="small" />
        </Box>
      </Stack>
    </ShowcaseSection>
  );
}
