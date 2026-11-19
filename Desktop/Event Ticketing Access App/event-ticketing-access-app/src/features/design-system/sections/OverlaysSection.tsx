"use client";

import { useState } from "react";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Info } from "lucide-react";
import {
  AppDrawer,
  AppIconButton,
  AppModal,
  AppTooltip,
  ConfirmationDialog,
  PrimaryButton,
  SecondaryButton,
} from "@/components/ui";
import { ShowcaseSection } from "../ShowcaseSection";

export function OverlaysSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [lastResult, setLastResult] = useState("No overlay action taken yet.");

  return (
    <ShowcaseSection
      title="Overlays"
      description="Dialogs, drawers, tooltips, and confirmations with labelled controls."
    >
      <Stack spacing={2}>
        <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1.5, alignItems: "center" }}>
          <PrimaryButton onClick={() => setModalOpen(true)}>Open modal</PrimaryButton>
          <SecondaryButton onClick={() => setDrawerOpen(true)}>Open drawer</SecondaryButton>
          <SecondaryButton onClick={() => setConfirmOpen(true)}>Open confirmation</SecondaryButton>
          <AppTooltip title="Tooltips add context without taking space.">
            <span style={{ display: "inline-flex" }}>
              <AppIconButton label="Tooltip example">
                <Info size={20} />
              </AppIconButton>
            </span>
          </AppTooltip>
        </Stack>

        <Typography variant="body2" color="text.secondary">
          {lastResult}
        </Typography>

        <AppModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          title="Demo modal"
          actions={
            <>
              <SecondaryButton onClick={() => setModalOpen(false)}>Cancel</SecondaryButton>
              <PrimaryButton
                onClick={() => {
                  setModalOpen(false);
                  setLastResult("Demo modal confirmed.");
                }}
              >
                Confirm
              </PrimaryButton>
            </>
          }
        >
          <Typography variant="body2" color="text.secondary">
            This modal demonstrates the shared dialog surface. All copy here is demo content.
          </Typography>
        </AppModal>

        <AppDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          title="Demo drawer"
        >
          <Stack spacing={1.5}>
            <Typography variant="body2" color="text.secondary">
              Drawers are suitable for secondary details or filters. The width adapts on small screens.
            </Typography>
            <SecondaryButton onClick={() => setDrawerOpen(false)}>Close drawer</SecondaryButton>
          </Stack>
        </AppDrawer>

        <ConfirmationDialog
          open={confirmOpen}
          title="Confirm demo action"
          message="This is a safe place to test the confirmation layout. No data will be changed."
          confirmLabel="Confirm demo"
          tone="primary"
          onConfirm={() => {
            setConfirmOpen(false);
            setLastResult("Demo confirmation accepted.");
          }}
          onCancel={() => {
            setConfirmOpen(false);
            setLastResult("Demo confirmation cancelled.");
          }}
        />
      </Stack>
    </ShowcaseSection>
  );
}
