"use client";

import { useState, type ReactNode } from "react";
import Box from "@mui/material/Box";
import LinearProgress from "@mui/material/LinearProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  CalendarCheck,
  CalendarDays,
  Eye,
  Plus,
  Ticket,
  Wallet,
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
import type { DataTableColumn } from "@/types/ui";
import type { SemanticTone } from "@/types/ui";
import { ROUTES } from "@/utils/routing";
import {
  eventsMetrics,
  recentOrders,
  ticketCredits,
  upcomingEvents,
} from "../data/events-dashboard.mock";
import type {
  EventOrder,
  EventsMetric,
  EventStatus,
  EventStatusFilter,
  EventSummary,
  PaymentStatus,
} from "../types/events.types";
import {
  formatCurrency,
  formatNumber,
  formatOrderAmount,
} from "../utils/format";
import { SalesAnalyticsCard } from "./SalesAnalyticsCard";

const eventStatusTone: Record<EventStatus, SemanticTone> = {
  Draft: "warning",
  Published: "success",
  Completed: "info",
  Cancelled: "error",
};

const paymentStatusTone: Record<PaymentStatus, SemanticTone> = {
  Paid: "success",
  Pending: "warning",
  Refunded: "neutral",
  Failed: "error",
};

const eventStatusTabs = [
  { label: "All", value: "all" },
  { label: "Published", value: "Published" },
  { label: "Draft", value: "Draft" },
  { label: "Completed", value: "Completed" },
  { label: "Cancelled", value: "Cancelled" },
];

const metricIcons: Record<string, ReactNode> = {
  events: <CalendarDays size={20} />,
  tickets: <Ticket size={20} />,
  revenue: <Wallet size={20} />,
  upcoming: <CalendarCheck size={20} />,
};

const metricTones: Record<string, SemanticTone> = {
  events: "primary",
  tickets: "info",
  revenue: "success",
  upcoming: "warning",
};

function eventColumns(
  onViewEvent: (event: EventSummary) => void,
): DataTableColumn<EventSummary>[] {
  return [
    {
      id: "event",
      header: "Event",
      minWidth: 220,
      accessor: (event) => (
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {event.name}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {event.timeLabel}
          </Typography>
        </Box>
      ),
    },
    {
      id: "date",
      header: "Date",
      minWidth: 130,
      accessor: (event) => event.dateLabel,
    },
    {
      id: "location",
      header: "Location",
      minWidth: 170,
      accessor: (event) => event.location,
    },
    {
      id: "tickets",
      header: "Tickets sold",
      minWidth: 170,
      accessor: (event) => {
        const percentage =
          event.capacity > 0
            ? Math.round((event.ticketsSold / event.capacity) * 100)
            : 0;

        return (
          <Box sx={{ minWidth: 120 }}>
            <Stack
              direction="row"
              sx={{ justifyContent: "space-between", gap: 1 }}
            >
              <Typography variant="caption">
                {formatNumber(event.ticketsSold)} /{" "}
                {formatNumber(event.capacity)}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {percentage}%
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={percentage}
              sx={{
                mt: 0.5,
                height: 6,
                borderRadius: 999,
                backgroundColor: "action.hover",
                "& .MuiLinearProgress-bar": { borderRadius: 999 },
              }}
            />
          </Box>
        );
      },
    },
    {
      id: "revenue",
      header: "Revenue",
      align: "right",
      minWidth: 110,
      accessor: (event) => (
        <Typography variant="body2" sx={{ fontWeight: 600 }}>
          {formatCurrency(event.revenue)}
        </Typography>
      ),
    },
    {
      id: "status",
      header: "Status",
      minWidth: 120,
      accessor: (event) => (
        <StatusBadge
          label={event.status}
          tone={eventStatusTone[event.status]}
          size="small"
        />
      ),
    },
    {
      id: "actions",
      header: "",
      align: "right",
      minWidth: 60,
      accessor: (event) => (
        <AppIconButton
          label={`View ${event.name}`}
          size="small"
          onClick={() => onViewEvent(event)}
        >
          <Eye size={17} />
        </AppIconButton>
      ),
    },
  ];
}

const orderColumns: DataTableColumn<EventOrder>[] = [
  {
    id: "order",
    header: "Order",
    minWidth: 120,
    accessor: (order) => (
      <Typography variant="body2" sx={{ fontWeight: 600 }}>
        {order.id}
      </Typography>
    ),
  },
  {
    id: "customer",
    header: "Customer",
    minWidth: 220,
    accessor: (order) => (
      <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
        <UserAvatar name={order.customer} size="small" />
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="body2" noWrap sx={{ fontWeight: 600 }}>
            {order.customer}
          </Typography>
          <Typography variant="caption" color="text.secondary" noWrap>
            {order.email}
          </Typography>
        </Box>
      </Stack>
    ),
  },
  {
    id: "event",
    header: "Event",
    minWidth: 190,
    accessor: (order) => order.event,
  },
  {
    id: "amount",
    header: "Amount",
    align: "right",
    minWidth: 100,
    accessor: (order) => (
      <Typography variant="body2" sx={{ fontWeight: 600 }}>
        {formatOrderAmount(order.amount)}
      </Typography>
    ),
  },
  {
    id: "status",
    header: "Payment",
    minWidth: 110,
    accessor: (order) => (
      <StatusBadge
        label={order.status}
        tone={paymentStatusTone[order.status]}
        size="small"
      />
    ),
  },
  {
    id: "date",
    header: "Date",
    minWidth: 190,
    accessor: (order) => order.dateLabel,
  },
];

/** Complete Events overview built on the shared workspace shell. */
export function EventsOverviewDashboard() {
  const session = useWorkspaceSession();
  const router = useRouter();
  const firstName = session.user?.firstName ?? "there";
  const workspaceName =
    session.activeWorkspace?.name ?? "Events workspace preview";
  const canCreateEvent =
    session.navigationRole !== null && session.navigationRole !== "MEMBER";
  const canManageBilling = session.navigationRole === "OWNER";
  const [statusFilter, setStatusFilter] = useState<EventStatusFilter>("all");
  const filteredEvents =
    statusFilter === "all"
      ? upcomingEvents
      : upcomingEvents.filter((event) => event.status === statusFilter);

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
            Here&apos;s what&apos;s happening across your events today.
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

        {canCreateEvent ? (
          <PrimaryButton
            component={Link}
            href={ROUTES.eventPaths.create}
            startIcon={<Plus size={18} />}
          >
            Create Event
          </PrimaryButton>
        ) : null}
      </Stack>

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
        {eventsMetrics.map((metric: EventsMetric) => (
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
            lg: "minmax(300px, 1fr) minmax(0, 2fr)",
          },
          gap: 2,
          alignItems: "stretch",
        }}
      >
        <AppCard
          title="Ticket credits"
          subtitle={`${ticketCredits.plan} · renews ${ticketCredits.renewsOn}`}
          actions={
            <StatusBadge
              label={`${ticketCredits.percentUsed}% used`}
              tone="warning"
              size="small"
            />
          }
        >
          <Stack spacing={2.25}>
            <Box>
              <Typography variant="h3" component="p">
                {formatNumber(ticketCredits.remaining)}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                credits remaining
              </Typography>
            </Box>

            <Box>
              <LinearProgress
                variant="determinate"
                value={ticketCredits.percentUsed}
                sx={{
                  height: 9,
                  borderRadius: 999,
                  backgroundColor: "action.hover",
                  "& .MuiLinearProgress-bar": {
                    borderRadius: 999,
                    backgroundColor: "secondary.main",
                  },
                }}
              />
              <Stack
                direction="row"
                sx={{ justifyContent: "space-between", mt: 0.75 }}
              >
                <Typography variant="caption" color="text.secondary">
                  {formatNumber(ticketCredits.used)} used
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {formatNumber(ticketCredits.total)} total
                </Typography>
              </Stack>
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                gap: 1,
              }}
            >
              {[
                { label: "Allocated", value: ticketCredits.total },
                { label: "Used", value: ticketCredits.used },
                { label: "Remaining", value: ticketCredits.remaining },
              ].map((item) => (
                <Box
                  key={item.label}
                  sx={{
                    p: 1.25,
                    borderRadius: 2,
                    backgroundColor: "background.default",
                    border: 1,
                    borderColor: "divider",
                  }}
                >
                  <Typography variant="caption" color="text.secondary">
                    {item.label}
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    {formatNumber(item.value)}
                  </Typography>
                </Box>
              ))}
            </Box>

            {canManageBilling ? (
              <SecondaryButton
                component={Link}
                href={ROUTES.eventPaths.subscription}
                startIcon={<Plus size={17} />}
                fullWidth
              >
                Buy additional credits
              </SecondaryButton>
            ) : (
              <Typography variant="caption" color="text.secondary">
                Contact your workspace owner to purchase more credits.
              </Typography>
            )}
          </Stack>
        </AppCard>

        <SalesAnalyticsCard />
      </Box>

      <AppCard
        title="Upcoming events"
        subtitle="Next events and latest results across your workspace."
        actions={
          <SecondaryButton
            component={Link}
            href={ROUTES.eventPaths.all}
            size="small"
            endIcon={<ArrowUpRight size={16} />}
          >
            View all
          </SecondaryButton>
        }
      >
        <Stack spacing={1.5}>
          <AppTabs
            items={eventStatusTabs}
            value={statusFilter}
            onChange={(value) => setStatusFilter(value as EventStatusFilter)}
            ariaLabel="Filter events by status"
          />
          <DataTable
            columns={eventColumns((event) =>
              router.push(`${ROUTES.eventPaths.all}?event=${event.id}`),
            )}
            rows={filteredEvents}
            rowKey={(event) => event.id}
            minWidth={1_040}
            emptyMessage="No events match this filter."
          />
        </Stack>
      </AppCard>

      <AppCard
        title="Recent orders"
        subtitle="Latest ticket purchases and payment status."
        actions={
          <SecondaryButton
            component={Link}
            href={ROUTES.eventPaths.transactions}
            size="small"
            endIcon={<ArrowUpRight size={16} />}
          >
            View transactions
          </SecondaryButton>
        }
      >
        <DataTable
          columns={orderColumns}
          rows={recentOrders}
          rowKey={(order) => order.id}
          minWidth={980}
          emptyMessage="No orders have been placed yet."
        />
      </AppCard>
    </Stack>
  );
}
