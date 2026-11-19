"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { FileSearch } from "lucide-react";
import { AppCard, EmptyState, ErrorState, LoadingState, PrimaryButton } from "@/components/ui";
import { ShowcaseSection } from "../ShowcaseSection";

export function FeedbackSection() {
  const [retries, setRetries] = useState(0);
  const [lastAction, setLastAction] = useState("No feedback action clicked yet.");

  return (
    <ShowcaseSection
      title="Feedback states"
      description="Consistent placeholders for empty, loading, and error situations."
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
          gap: 2,
        }}
      >
        <AppCard title="Empty state" subtitle="Use when a list has no records.">
          <EmptyState
            title="No demo records"
            description="This placeholder uses static showcase content only."
            icon={<FileSearch size={26} />}
            action={
              <PrimaryButton size="small" onClick={() => setLastAction("Empty-state action clicked.")}>
                Add sample
              </PrimaryButton>
            }
          />
        </AppCard>

        <AppCard title="Loading state — spinner" subtitle="Use for a short, simple wait.">
          <LoadingState message="Loading demo content…" />
        </AppCard>

        <AppCard title="Loading state — skeleton" subtitle="Use when the page shape is known.">
          <LoadingState variant="skeleton" skeletonRows={3} message="Loading demo rows" />
        </AppCard>

        <AppCard title="Error state" subtitle="Use with a retry action when recovery is possible.">
          <Stack spacing={1.5}>
            <ErrorState
              description="This is a simulated error message for design review."
              onRetry={() => setRetries((current) => current + 1)}
            />
            <Typography variant="caption" color="text.secondary">
              Retry clicked {retries} time{retries === 1 ? "" : "s"}. {lastAction}
            </Typography>
          </Stack>
        </AppCard>
      </Box>
    </ShowcaseSection>
  );
}
