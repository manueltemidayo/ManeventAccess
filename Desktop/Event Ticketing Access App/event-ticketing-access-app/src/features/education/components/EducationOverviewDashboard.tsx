"use client";

import { useState, type ReactNode } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  Eye,
  GraduationCap,
  Plus,
  ScanLine,
  ShieldAlert,
  UserRoundCheck,
  Users,
  XCircle,
} from "lucide-react";
import {
  AppCard,
  AppIconButton,
  AppTabs,
  DataTable,
  PrimaryButton,
  SecondaryButton,
  StatisticCard,
  StatusBadge,
  UserAvatar,
} from "@/components/ui";
import { useWorkspaceSession } from "@/features/dashboard/hooks/useWorkspaceSession";
import type { DataTableColumn, SemanticTone } from "@/types/ui";
import { ROUTES } from "@/utils/routing";
import { AttendanceOverviewCard } from "./AttendanceOverviewCard";
import {
  educationMetrics,
  pendingPickups,
  pickupActivity,
  recentCheckIns,
} from "../data/education-dashboard.mock";
import type {
  CheckInFilter,
  CheckInRecord,
  EducationMetric,
  PickupActivityStatus,
} from "../types/education.types";

const metricIcons: Record<string, ReactNode> = {
  students: <GraduationCap size={20} />,
  present: <ClipboardCheck size={20} />,
  late: <Clock3 size={20} />,
  pickups: <UserRoundCheck size={20} />,
};

const metricTones: Record<string, SemanticTone> = {
  students: "primary",
  present: "success",
  late: "warning",
  pickups: "info",
};

const checkInTabs = [
  { label: "All", value: "all" },
  { label: "On time", value: "On time" },
  { label: "Late", value: "Late" },
];

const activityTabs = [
  { label: "All", value: "all" },
  { label: "Completed", value: "Completed" },
  { label: "In progress", value: "In progress" },
  { label: "Denied", value: "Denied" },
];

const checkInTone: Record<CheckInRecord["status"], SemanticTone> = {
  "On time": "success",
  Late: "warning",
};

const requestTone: Record<
  (typeof pendingPickups)[number]["status"],
  SemanticTone
> = {
  "Awaiting verification": "warning",
  "Ready for pickup": "success",
};

const activityTone: Record<PickupActivityStatus, SemanticTone> = {
  Completed: "success",
  "In progress": "info",
  Denied: "error",
};

function activityIcon(status: PickupActivityStatus): ReactNode {
  if (status === "Completed") return <CheckCircle2 size={17} />;
  if (status === "In progress") return <Clock3 size={17} />;
  return <XCircle size={17} />;
}

function checkInColumns(
  onViewStudent: (record: CheckInRecord) => void,
): DataTableColumn<CheckInRecord>[] {
  return [
    {
      id: "student",
      header: "Student",
      minWidth: 220,
      accessor: (record) => (
        <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
          <UserAvatar name={record.student} size="small" />
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="body2" noWrap sx={{ fontWeight: 600 }}>
              {record.student}
            </Typography>
            <Typography variant="caption" color="text.secondary" noWrap>
              {record.grade}
            </Typography>
          </Box>
        </Stack>
      ),
    },
    {
      id: "time",
      header: "Check-in",
      minWidth: 110,
      accessor: (record) => record.timeLabel,
    },
    {
      id: "method",
      header: "Method",
      minWidth: 120,
      accessor: (record) => record.method,
    },
    {
      id: "gate",
      header: "Gate",
      minWidth: 100,
      accessor: (record) => record.gate,
    },
    {
      id: "status",
      header: "Status",
      minWidth: 110,
      accessor: (record) => (
        <StatusBadge
          label={record.status}
          tone={checkInTone[record.status]}
          size="small"
        />
      ),
    },
    {
      id: "actions",
      header: "",
      align: "right",
      minWidth: 60,
      accessor: (record) => (
        <AppIconButton
          label={`View ${record.student}`}
          size="small"
          onClick={() => onViewStudent(record)}
        >
          <Eye size={17} />
        </AppIconButton>
      ),
    },
  ];
}

/** Complete Education overview built around student safety and attendance. */
export function EducationOverviewDashboard() {
  const session = useWorkspaceSession();
  const router = useRouter();
  const firstName = session.user?.firstName ?? "there";
  const workspaceName =
    session.activeWorkspace?.name ?? "Education workspace preview";
  const canManageStudents =
    session.navigationRole !== null && session.navigationRole !== "MEMBER";
  const canReviewPickups = canManageStudents;
  const [checkInFilter, setCheckInFilter] = useState<CheckInFilter>("all");
  const [activityFilter, setActivityFilter] = useState<
    "all" | PickupActivityStatus
  >("all");

  const filteredCheckIns =
    checkInFilter === "all"
      ? recentCheckIns
      : recentCheckIns.filter((record) => record.status === checkInFilter);

  const filteredActivity =
    activityFilter === "all"
      ? pickupActivity
      : pickupActivity.filter((item) => item.status === activityFilter);

  return (
    <Stack spacing={3}>
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={2}
        sx={{
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", md: "center" },
        }}
      >
        <Stack spacing={0.5}>
          <Stack
            direction="row"
            spacing={1}
            sx={{ alignItems: "center", flexWrap: "wrap" }}
          >
            <Typography variant="h3" component="h2">
              Good morning, {firstName}
            </Typography>
            <StatusBadge label="Sample data" tone="neutral" size="small" />
          </Stack>
          <Typography variant="body2" color="text.secondary">
            Here&apos;s what&apos;s happening across your students today.
          </Typography>
          <Stack
            direction="row"
            spacing={0.75}
            sx={{ alignItems: "center", pt: 0.5 }}
          >
            <Box
              aria-hidden
              sx={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                backgroundColor: "secondary.main",
              }}
            />
            <Typography variant="caption" color="text.secondary">
              {workspaceName}
            </Typography>
          </Stack>
        </Stack>

        {canManageStudents ? (
          <PrimaryButton
            component={Link}
            href={ROUTES.educationPaths.registerStudent}
            startIcon={<Plus size={18} />}
          >
            Register Student
          </PrimaryButton>
        ) : null}
      </Stack>

      <Alert
        severity="warning"
        action={
          canReviewPickups ? (
            <SecondaryButton
              component={Link}
              href={ROUTES.educationPaths.pickupAuthorization}
              size="small"
              endIcon={<ArrowUpRight size={16} />}
            >
              Review requests
            </SecondaryButton>
          ) : undefined
        }
      >
        {pendingPickups.length} pickup requests need attention. Verify guardian
        details before dismissal.
      </Alert>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            lg: "repeat(4, minmax(0, 1fr))",
          },
          gap: 2,
        }}
      >
        {educationMetrics.map((metric: EducationMetric) => (
          <StatisticCard
            key={metric.id}
            label={metric.label}
            value={metric.value}
            change={metric.change}
            icon={metricIcons[metric.id]}
            tone={metricTones[metric.id] ?? "primary"}
          />
        ))}
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "minmax(0, 2fr) minmax(300px, 1fr)",
          },
          gap: 2,
          alignItems: "stretch",
        }}
      >
        <AttendanceOverviewCard />

        <AppCard
          title="Pending pickups"
          subtitle="Guardian requests awaiting verification."
          actions={
            <StatusBadge
              label={`${pendingPickups.length} open`}
              tone="warning"
              size="small"
            />
          }
        >
          <Stack spacing={1.25}>
            {pendingPickups.map((request) => (
              <Box
                key={request.id}
                sx={{
                  p: 1.5,
                  borderRadius: 2,
                  border: 1,
                  borderColor: "divider",
                  backgroundColor: "background.default",
                }}
              >
                <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
                  <UserAvatar name={request.guardian} size="small" />
                  <Box sx={{ minWidth: 0, flex: 1 }}>
                    <Typography variant="body2" noWrap sx={{ fontWeight: 700 }}>
                      {request.guardian}
                    </Typography>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      noWrap
                    >
                      {request.relationship} · {request.student}
                    </Typography>
                  </Box>
                  <StatusBadge
                    label={request.status}
                    tone={requestTone[request.status]}
                    size="small"
                  />
                </Stack>
                <Stack
                  direction="row"
                  spacing={1}
                  sx={{
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 1,
                    mt: 1.25,
                  }}
                >
                  <Typography variant="caption" color="text.secondary">
                    {request.requestedAt} · {request.note}
                  </Typography>
                  {canReviewPickups ? (
                    <SecondaryButton
                      component={Link}
                      href={`${ROUTES.educationPaths.pickupAuthorization}?request=${request.id}`}
                      size="small"
                    >
                      Review
                    </SecondaryButton>
                  ) : null}
                </Stack>
              </Box>
            ))}
          </Stack>
        </AppCard>
      </Box>

      <AppCard
        title="Recent check-ins"
        subtitle="Latest student arrivals recorded at the gate."
        actions={
          <SecondaryButton
            component={Link}
            href={ROUTES.educationPaths.dailyAttendance}
            size="small"
            endIcon={<ArrowUpRight size={16} />}
          >
            Daily register
          </SecondaryButton>
        }
      >
        <Stack spacing={1.5}>
          <AppTabs
            items={checkInTabs}
            value={checkInFilter}
            onChange={(value) => setCheckInFilter(value as CheckInFilter)}
            ariaLabel="Filter check-ins by status"
          />
          <DataTable
            columns={checkInColumns((record) =>
              router.push(
                `${ROUTES.educationPaths.studentProfiles}?student=${record.id}`,
              ),
            )}
            rows={filteredCheckIns}
            rowKey={(record) => record.id}
            minWidth={760}
            emptyMessage="No check-ins match this filter."
          />
        </Stack>
      </AppCard>

      <AppCard
        title="Authorized pickup activity"
        subtitle="Verified guardian pickups and access decisions."
        actions={
          <SecondaryButton
            component={Link}
            href={ROUTES.educationPaths.pickupHistory}
            size="small"
            endIcon={<ArrowUpRight size={16} />}
          >
            View history
          </SecondaryButton>
        }
      >
        <Stack spacing={2}>
          <AppTabs
            items={activityTabs}
            value={activityFilter}
            onChange={(value) =>
              setActivityFilter(value as "all" | PickupActivityStatus)
            }
            ariaLabel="Filter pickup activity by status"
          />

          <Stack spacing={0}>
            {filteredActivity.map((item, index) => (
              <Stack
                key={item.id}
                direction="row"
                spacing={1.5}
                sx={{
                  py: 1.5,
                  borderBottom:
                    index < filteredActivity.length - 1 ? 1 : 0,
                  borderColor: "divider",
                }}
              >
                <Box
                  aria-hidden
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 34,
                    height: 34,
                    flexShrink: 0,
                    borderRadius: "50%",
                    backgroundColor: `${activityTone[item.status]}.light`,
                    color: `${activityTone[item.status]}.dark`,
                  }}
                >
                  {activityIcon(item.status)}
                </Box>
                <Box sx={{ minWidth: 0, flex: 1 }}>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    {item.guardian} · {item.student}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {item.timeLabel} · {item.verifiedBy}
                  </Typography>
                </Box>
                <StatusBadge
                  label={item.status}
                  tone={activityTone[item.status]}
                  size="small"
                />
              </Stack>
            ))}
          </Stack>
        </Stack>
      </AppCard>

      <Stack direction="row" spacing={1.5} sx={{ flexWrap: "wrap", gap: 1.5 }}>
        <SecondaryButton
          component={Link}
          href={ROUTES.educationPaths.authorizedPersons}
          startIcon={<ShieldAlert size={17} />}
        >
          Authorized persons
        </SecondaryButton>
        <SecondaryButton
          component={Link}
          href={ROUTES.educationPaths.scanner}
          startIcon={<ScanLine size={17} />}
        >
          Open QR scanner
        </SecondaryButton>
        <SecondaryButton
          component={Link}
          href={ROUTES.educationPaths.students}
          startIcon={<Users size={17} />}
        >
          Browse students
        </SecondaryButton>
      </Stack>
    </Stack>
  );
}
