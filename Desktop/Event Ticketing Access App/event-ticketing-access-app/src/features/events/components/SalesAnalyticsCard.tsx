"use client";

import { useId, useMemo, useState } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { alpha, useTheme } from "@mui/material/styles";
import { AppCard, AppTabs, StatusBadge } from "@/components/ui";
import { salesSeries } from "../data/events-dashboard.mock";
import type { SalesMetric, SalesPeriod } from "../types/events.types";
import {
  formatCompactCurrency,
  formatCompactNumber,
  formatCurrency,
  formatNumber,
} from "../utils/format";

const CHART_WIDTH = 720;
const CHART_HEIGHT = 260;
const PADDING = { top: 16, right: 16, bottom: 40, left: 56 };

const periodTabs = [
  { label: "7 days", value: "7" },
  { label: "30 days", value: "30" },
  { label: "90 days", value: "90" },
];

const metricTabs = [
  { label: "Revenue", value: "revenue" },
  { label: "Tickets", value: "tickets" },
];

/** Dependency-free SVG chart with period and metric controls. */
export function SalesAnalyticsCard() {
  const theme = useTheme();
  const rawId = useId();
  const gradientId = `events-sales-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [period, setPeriod] = useState<SalesPeriod>("30");
  const [metric, setMetric] = useState<SalesMetric>("revenue");

  const series = salesSeries[period];
  const values = series.map((point) => point[metric]);
  const total = values.reduce((sum, value) => sum + value, 0);
  const peak = Math.max(...values);
  const maxValue = Math.max(...values, 1) * 1.15;

  const chartColor =
    metric === "revenue" ? theme.palette.primary.main : theme.palette.info.main;

  const plotWidth = CHART_WIDTH - PADDING.left - PADDING.right;
  const plotHeight = CHART_HEIGHT - PADDING.top - PADDING.bottom;

  const points = values.map((value, index) => ({
    x:
      PADDING.left +
      (series.length === 1 ? 0 : (index / (series.length - 1)) * plotWidth),
    y: PADDING.top + plotHeight - (value / maxValue) * plotHeight,
  }));

  const linePath = points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ");

  const areaPath = `M ${points[0].x} ${PADDING.top + plotHeight} L ${points
    .map((point) => `${point.x} ${point.y}`)
    .join(" L ")} L ${points[points.length - 1].x} ${
    PADDING.top + plotHeight
  } Z`;

  const labelStep = Math.max(1, Math.ceil((series.length - 1) / 5));
  const xTickIndices = useMemo(() => {
    const indices = new Set<number>();

    for (let index = 0; index < series.length; index += labelStep) {
      indices.add(index);
    }

    indices.add(series.length - 1);
    return [...indices].sort((first, second) => first - second);
  }, [labelStep, series.length]);

  const axisLabel = (value: number) =>
    metric === "revenue"
      ? formatCompactCurrency(value)
      : formatCompactNumber(value);

  return (
    <AppCard
      title="Sales & attendance"
      subtitle="Revenue and ticket volume across the selected period."
    >
      <Stack spacing={2.5}>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={1.5}
          sx={{
            justifyContent: "space-between",
            alignItems: { xs: "stretch", md: "center" },
          }}
        >
          <AppTabs
            items={periodTabs}
            value={period}
            onChange={(value) => setPeriod(value as SalesPeriod)}
            ariaLabel="Sales chart period"
          />
          <AppTabs
            items={metricTabs}
            value={metric}
            onChange={(value) => setMetric(value as SalesMetric)}
            ariaLabel="Sales chart metric"
          />
        </Stack>

        <Stack
          direction="row"
          spacing={1.5}
          sx={{ alignItems: "flex-end", flexWrap: "wrap" }}
        >
          <Box>
            <Typography variant="h4" component="p">
              {metric === "revenue"
                ? formatCurrency(total)
                : formatNumber(total)}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {metric === "revenue" ? "Revenue" : "Tickets"} · last {period}{" "}
              days
            </Typography>
          </Box>
          <StatusBadge
            label={`Peak ${axisLabel(peak)}`}
            tone="neutral"
            size="small"
          />
        </Stack>

        <Box
          component="svg"
          role="img"
          aria-label={`${metric} over the last ${period} days`}
          viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
          sx={{ display: "block", width: "100%", height: "auto" }}
        >
          <defs>
            <linearGradient
              id={gradientId}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor={alpha(chartColor, 0.24)}
              />
              <stop
                offset="100%"
                stopColor={alpha(chartColor, 0.02)}
              />
            </linearGradient>
          </defs>

          {[0, 0.25, 0.5, 0.75, 1].map((tick) => {
            const y = PADDING.top + plotHeight - tick * plotHeight;

            return (
              <g key={`grid-${tick}`}>
                <line
                  x1={PADDING.left}
                  x2={CHART_WIDTH - PADDING.right}
                  y1={y}
                  y2={y}
                  stroke={theme.palette.divider}
                  strokeWidth={1}
                />
                <text
                  x={PADDING.left - 10}
                  y={y + 4}
                  textAnchor="end"
                  fill={theme.palette.text.secondary}
                  fontFamily={theme.typography.fontFamily}
                  fontSize={11}
                >
                  {axisLabel(maxValue * tick)}
                </text>
              </g>
            );
          })}

          <path d={areaPath} fill={`url(#${gradientId})`} />
          <path
            d={linePath}
            fill="none"
            stroke={chartColor}
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {series.length <= 7
            ? points.map((point, index) => (
                <circle
                  key={`dot-${index}`}
                  cx={point.x}
                  cy={point.y}
                  r={3}
                  fill={theme.palette.background.paper}
                  stroke={chartColor}
                  strokeWidth={2}
                />
              ))
            : null}

          <circle
            cx={points[points.length - 1].x}
            cy={points[points.length - 1].y}
            r={4.5}
            fill={chartColor}
            stroke={theme.palette.background.paper}
            strokeWidth={2.5}
          />

          {xTickIndices.map((index) => (
            <text
              key={`label-${index}`}
              x={points[index].x}
              y={CHART_HEIGHT - 14}
              textAnchor={
                index === 0
                  ? "start"
                  : index === series.length - 1
                    ? "end"
                    : "middle"
              }
              fill={theme.palette.text.secondary}
              fontFamily={theme.typography.fontFamily}
              fontSize={11}
            >
              {series[index].label}
            </text>
          ))}
        </Box>
      </Stack>
    </AppCard>
  );
}
