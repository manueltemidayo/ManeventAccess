"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Bell, Download, Plus } from "lucide-react";
import {
  AppIconButton,
  PrimaryButton,
  SecondaryButton,
} from "@/components/ui";
import { ShowcaseSection } from "../ShowcaseSection";

export function ActionsSection() {
  const [lastAction, setLastAction] = useState("No action clicked yet.");

  return (
    <ShowcaseSection
      title="Actions"
      description="Primary, secondary, and icon-only buttons with shared sizing and spacing."
    >
      <Stack spacing={2}>
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <PrimaryButton startIcon={<Plus size={18} />} onClick={() => setLastAction("Primary action clicked.")}>
            Create event
          </PrimaryButton>
          <SecondaryButton
            startIcon={<Download size={18} />}
            onClick={() => setLastAction("Secondary action clicked.")}
          >
            Export
          </SecondaryButton>
          <AppIconButton label="Notifications" onClick={() => setLastAction("Icon action clicked.")}>
            <Bell size={20} />
          </AppIconButton>
        </Box>
        <Typography variant="caption" color="text.secondary">
          {lastAction}
        </Typography>
      </Stack>
    </ShowcaseSection>
  );
}
