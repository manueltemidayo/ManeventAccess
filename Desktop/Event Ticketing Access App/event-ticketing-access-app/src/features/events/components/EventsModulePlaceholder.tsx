"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Compass,
  Construction,
  Sparkles,
} from "lucide-react";
import {
  AppCard,
  PrimaryButton,
  SecondaryButton,
  StatusBadge,
} from "@/components/ui";
import { ROUTES } from "@/utils/routing";

export type EventsModulePlaceholderProps = {
  title: string;
  description: string;
  pathname: string;
};

const sectionLabels: Record<string, string> = {
  all: "Event Management",
  create: "Event Creation",
  drafts: "Draft Events",
  published: "Published Events",
  past: "Past Events",
  tickets: "Ticket Management",
  orders: "Orders & Sales",
  attendees: "Attendees",
  "access-control": "Access Control",
  team: "Team Management",
  subscription: "Subscription & Usage",
  reports: "Reports & Analytics",
  settings: "Workspace Settings",
};

const plannedBySection: Record<string, string[]> = {
  all: [
    "Search, filter, and sort the full event portfolio.",
    "Duplicate an event to speed up repeat programming.",
    "Archive or restore events without losing history.",
  ],
  create: [
    "Multi-step event setup with date, venue, and capacity.",
    "Ticket types, pricing tiers, and sales windows.",
    "Publish controls with a reviewable draft state.",
  ],
  drafts: [
    "Autosaved drafts with completeness indicators.",
    "Collaborator notes and approval checkpoints.",
    "One-click publishing once checklist items pass.",
  ],
  published: [
    "Live sales monitoring for every published event.",
    "Pause or resume ticket sales per event.",
    "Share public event pages and checkout links.",
  ],
  past: [
    "Completed event history with final sales totals.",
    "Attendance reconciliation and refund summaries.",
    "Clone past events into new programming.",
  ],
  tickets: [
    "Issue, reissue, and revoke attendee tickets.",
    "Track ticket status across every event.",
    "Bulk actions for transfers and cancellations.",
  ],
  orders: [
    "Order-level detail with payment state history.",
    "Refunds, partial refunds, and payment retries.",
    "Exportable transaction ledger for reconciliation.",
  ],
  attendees: [
    "Searchable attendee directory across events.",
    "Ticket and check-in status per attendee.",
    "Guest list management with grouped parties.",
  ],
  "access-control": [
    "QR scanning with live validation feedback.",
    "Check-in and check-out timing per attendee.",
    "Complete scan and access log history.",
  ],
  team: [
    "Invite staff with role-based permissions.",
    "Assign event-level responsibilities.",
    "Review pending invitations and access changes.",
  ],
  subscription: [
    "Plan usage, ticket credits, and renewal dates.",
    "Purchase additional ticket credits.",
    "Download invoices and billing history.",
  ],
  reports: [
    "Revenue, ticket sales, and attendance trends.",
    "Per-event performance comparisons.",
    "Scheduled exports for finance and operations.",
  ],
  settings: [
    "Organization profile and public branding.",
    "Workspace defaults for timezone and currency.",
    "Notification preferences for the events team.",
  ],
};

function getSectionKey(pathname: string): string {
  return pathname.split("/").filter(Boolean)[2] ?? "all";
}

/** Visual-only destination for Events modules that arrive in later phases. */
export function EventsModulePlaceholder({
  title,
  description,
  pathname,
}: EventsModulePlaceholderProps) {
  const sectionKey = getSectionKey(pathname);
  const sectionLabel = sectionLabels[sectionKey] ?? title;
  const planned = plannedBySection[sectionKey] ?? [
    "This module is queued for a later build phase.",
    "Its data model and workflow are being finalised.",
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
          gridTemplateColumns: { xs: "1fr", lg: "minmax(0, 2fr) minmax(0, 1fr)" },
          gap: 2,
          alignItems: "stretch",
        }}
      >
        <AppCard
          title="What this module will include"
          subtitle={`Planned capabilities for ${sectionLabel.toLowerCase()}.`}
          actions={<Construction size={20} aria-hidden />}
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

        <AppCard title="Phase status" subtitle="Where the Events workspace stands.">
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
                  Metrics, credits, events, orders, and analytics.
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
                now. No records are created, edited, or charged in this build.
              </Typography>
            </Box>
          </Stack>
        </AppCard>
      </Box>

      <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
        <PrimaryButton
          component={Link}
          href={ROUTES.eventPaths.overview}
          startIcon={<ArrowLeft size={17} />}
        >
          Back to overview
        </PrimaryButton>
        <SecondaryButton
          component={Link}
          href={ROUTES.eventPaths.all}
          startIcon={<CalendarDays size={17} />}
        >
          Browse all events
        </SecondaryButton>
        <SecondaryButton
          component={Link}
          href={ROUTES.eventPaths.reports}
          startIcon={<Compass size={17} />}
        >
          Open reports
        </SecondaryButton>
      </Stack>
    </Stack>
  );
}
