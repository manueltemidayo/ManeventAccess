"use client";

import Button from "@mui/material/Button";
import type { SemanticTone } from "@/types/ui";
import { AppModal } from "./ModalDialog";

export type ConfirmationDialogProps = {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: Extract<SemanticTone, "primary" | "error" | "warning">;
  onConfirm: () => void;
  onCancel: () => void;
};

/** Focused yes/no dialog for potentially destructive actions. */
export function ConfirmationDialog({
  open,
  title,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  tone = "primary",
  onConfirm,
  onCancel,
}: ConfirmationDialogProps) {
  return (
    <AppModal
      open={open}
      onClose={onCancel}
      title={title}
      maxWidth="xs"
      actions={
        <>
          <Button variant="text" color="inherit" onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button
            variant="contained"
            color={tone === "primary" ? "primary" : tone}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      {message}
    </AppModal>
  );
}
