"use client";

import { useState } from "react";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Home, Layers3, Settings2 } from "lucide-react";
import { AppBreadcrumbs, AppCard, AppTabs } from "@/components/ui";
import type { AppTabItem } from "@/components/ui";
import { ShowcaseSection } from "../ShowcaseSection";

const demoTabs: AppTabItem[] = [
  { label: "Overview", value: "overview", icon: <Home size={16} /> },
  { label: "Components", value: "components", icon: <Layers3 size={16} /> },
  { label: "Settings", value: "settings", icon: <Settings2 size={16} /> },
  { label: "Disabled", value: "disabled", disabled: true },
];

export function NavigationSection() {
  const [tab, setTab] = useState("overview");

  return (
    <ShowcaseSection
      title="Navigation"
      description="Breadcrumb trails and tabs with accessible labels and responsive scrolling."
    >
      <Stack spacing={2.5}>
        <AppCard title="Breadcrumbs" subtitle="The final crumb is plain text; earlier crumbs are links.">
          <AppBreadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Design system", href: "/showcase" },
              { label: "Navigation" },
            ]}
          />
        </AppCard>

        <AppCard title="Tabs" subtitle="String values make state easy to read and persist.">
          <Stack spacing={1.5}>
            <AppTabs
              items={demoTabs}
              value={tab}
              onChange={setTab}
              ariaLabel="Showcase navigation tabs"
            />
            <Typography variant="body2" color="text.secondary">
              Selected demo tab: <strong>{tab}</strong>
            </Typography>
          </Stack>
        </AppCard>
      </Stack>
    </ShowcaseSection>
  );
}
