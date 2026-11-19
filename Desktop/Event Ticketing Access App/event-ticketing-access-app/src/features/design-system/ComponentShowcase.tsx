import { Suspense } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { LoadingState } from "@/components/ui";
import { ActionsSection } from "./sections/ActionsSection";
import { DataDisplaySection } from "./sections/DataDisplaySection";
import { FeedbackSection } from "./sections/FeedbackSection";
import { InputsSection } from "./sections/InputsSection";
import { NavigationSection } from "./sections/NavigationSection";
import { OverlaysSection } from "./sections/OverlaysSection";

/**
 * Temporary design-system showcase (Server Component).
 *
 * Interactive sections are individual Client Components so the page itself
 * stays server-rendered and easy to replace later.
 */
export function ComponentShowcase() {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
      <Stack spacing={4}>
        <Box component="header">
          <Typography variant="h2" component="h1">
            Component showcase
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 1, maxWidth: 720 }}>
            A temporary page for reviewing the shared design system. Every example uses static
            demo data and does not represent real records.
          </Typography>
          <Box sx={{ mt: 2 }}>
            <Link href="/" style={{ color: "inherit" }}>
              ← Back to home
            </Link>
          </Box>
        </Box>

        <Alert severity="info">
          Demo data only: names, counts, statuses, and messages on this page are illustrative.
        </Alert>

        <ActionsSection />
        {/*
          The date picker reads the current date while initializing. With Cache
          Components enabled, this client subtree streams behind a Suspense
          boundary instead of making the whole route wait during prerender.
        */}
        <Suspense fallback={<LoadingState message="Loading demo inputs…" />}>
          <InputsSection />
        </Suspense>
        <DataDisplaySection />
        <NavigationSection />
        <FeedbackSection />
        <OverlaysSection />
      </Stack>
    </Container>
  );
}
