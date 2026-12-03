"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Stack from "@mui/material/Stack";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PrimaryButton } from "@/components/ui";

export type StepActionsProps = {
  onBack: () => void;
  onContinue: () => void;
  continueLabel?: string;
  backLabel?: string;
  continueDisabled?: boolean;
  loading?: boolean;
};

/** Shared Back / Continue action row for onboarding forms. */
export function StepActions({
  onBack,
  onContinue,
  continueLabel = "Continue",
  backLabel = "Back",
  continueDisabled = false,
  loading = false,
}: StepActionsProps) {
  return (
    <Stack
      direction={{ xs: "column-reverse", sm: "row" }}
      spacing={1.5}
      sx={{ mt: 4, width: "100%" }}
    >
      <Button
        type="button"
        variant="text"
        onClick={onBack}
        startIcon={<ArrowLeft size={17} />}
        sx={{ minHeight: 44, color: "text.secondary" }}
      >
        {backLabel}
      </Button>
      <Box sx={{ flex: 1, display: { xs: "none", sm: "block" } }} />
      <PrimaryButton
        type="button"
        onClick={onContinue}
        disabled={continueDisabled || loading}
        startIcon={
          loading ? (
            <CircularProgress size={16} color="inherit" />
          ) : (
            <ArrowRight size={17} />
          )
        }
        sx={{ minHeight: 44, px: 3, width: { xs: "100%", sm: "auto" } }}
      >
        {continueLabel}
      </PrimaryButton>
    </Stack>
  );
}
