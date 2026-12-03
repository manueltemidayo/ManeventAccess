"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { AppCard, AppTabs, StatusBadge } from "@/components/ui";
import {
  attendanceByGrade,
  attendanceSummary,
} from "../data/education-dashboard.mock";
import type { AttendancePeriod, GradeAttendance } from "../types/education.types";
import { formatNumber, formatPercent } from "../utils/format";

const periodTabs = [
  { label: "Today", value: "today" },
  { label: "This week", value: "week" },
  { label: "This month", value: "month" },
];

const legend = [
  { label: "Present", color: "success.main" },
  { label: "Late", color: "warning.main" },
  { label: "Absent", color: "error.main" },
];

function percentages(row: GradeAttendance) {
  const total = Math.max(row.present + row.late + row.absent, 1);

  return {
    present: (row.present / total) * 100,
    late: (row.late / total) * 100,
    absent: (row.absent / total) * 100,
  };
}

/** Attendance composition by grade, with period switching. */
export function AttendanceOverviewCard() {
  const [period, setPeriod] = useState<AttendancePeriod>("today");
  const summary = attendanceSummary[period];
  const rows = attendanceByGrade[period];

  return (
    <AppCard
      title="Attendance overview"
      subtitle={`Student presence across grade groups · ${summary.label.toLowerCase()}.`}
      actions={
        <StatusBadge
          label={`${formatPercent(summary.rate)} present`}
          tone="success"
          size="small"
        />
      }
    >
      <Stack spacing={2.5}>
        <Stack
          direction="row"
          spacing={1.5}
          sx={{ alignItems: "flex-end", flexWrap: "wrap", gap: 1.5 }}
        >
          <Box>
            <Typography variant="h3" component="p">
              {formatPercent(summary.rate)}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Attendance rate
            </Typography>
          </Box>
          <Box>
            <Typography variant="h5" component="p">
              {formatNumber(summary.present)}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Present
            </Typography>
          </Box>
          <Box>
            <Typography variant="h5" component="p">
              {formatNumber(summary.late)}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Late
            </Typography>
          </Box>
          <Box>
            <Typography variant="h5" component="p">
              {formatNumber(summary.absent)}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Absent
            </Typography>
          </Box>
        </Stack>

        <AppTabs
          items={periodTabs}
          value={period}
          onChange={(value) => setPeriod(value as AttendancePeriod)}
          ariaLabel="Attendance reporting period"
        />

        <Stack spacing={1.75}>
          {rows.map((row) => {
            const share = percentages(row);

            return (
              <Box key={row.grade}>
                <Stack
                  direction="row"
                  sx={{ justifyContent: "space-between", gap: 1, mb: 0.75 }}
                >
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {row.grade}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {formatNumber(row.present + row.late + row.absent)} students
                  </Typography>
                </Stack>
                <Box
                  role="img"
                  aria-label={`${row.grade}: ${row.present} present, ${row.late} late, ${row.absent} absent`}
                  sx={{
                    display: "flex",
                    height: 10,
                    borderRadius: 999,
                    overflow: "hidden",
                    backgroundColor: "action.hover",
                  }}
                >
                  <Box sx={{ width: `${share.present}%`, backgroundColor: "success.main" }} />
                  <Box sx={{ width: `${share.late}%`, backgroundColor: "warning.main" }} />
                  <Box sx={{ width: `${share.absent}%`, backgroundColor: "error.main" }} />
                </Box>
              </Box>
            );
          })}
        </Stack>

        <Stack direction="row" spacing={2} sx={{ flexWrap: "wrap", gap: 1.5 }}>
          {legend.map((item) => (
            <Stack
              key={item.label}
              direction="row"
              spacing={0.75}
              sx={{ alignItems: "center" }}
            >
              <Box
                aria-hidden
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  backgroundColor: item.color,
                }}
              />
              <Typography variant="caption" color="text.secondary">
                {item.label}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </Stack>
    </AppCard>
  );
}
