"use client";

import { useId, type ReactNode } from "react";
import Box from "@mui/material/Box";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { X } from "lucide-react";
import { AppIconButton } from "./IconButton";

export type AppModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  actions?: ReactNode;
  maxWidth?: "xs" | "sm" | "md" | "lg";
  fullWidth?: boolean;
};

/** Reusable modal with a labelled title and accessible close button. */
export function AppModal({
  open,
  onClose,
  title,
  children,
  actions,
  maxWidth = "sm",
  fullWidth = true,
}: AppModalProps) {
  const titleId = useId();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby={titleId}
      maxWidth={maxWidth}
      fullWidth={fullWidth}
    >
      <DialogTitle id={titleId} sx={{ pr: 6 }}>
        <Stack sx={{ flexDirection: "row", alignItems: "center", gap: 1 }}>
          <Typography variant="h6" component="span">
            {title}
          </Typography>
        </Stack>
        <Box sx={{ position: "absolute", right: 8, top: 8 }}>
          <AppIconButton label="Close dialog" size="small" onClick={onClose}>
            <X size={18} />
          </AppIconButton>
        </Box>
      </DialogTitle>
      <DialogContent dividers>{children}</DialogContent>
      {actions ? <DialogActions sx={{ px: 3, py: 2 }}>{actions}</DialogActions> : null}
    </Dialog>
  );
}
