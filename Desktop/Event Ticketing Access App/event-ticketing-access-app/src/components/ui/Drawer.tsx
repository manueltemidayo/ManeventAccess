"use client";

import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { X } from "lucide-react";
import { AppIconButton } from "./IconButton";

export type AppDrawerProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  anchor?: "left" | "right" | "top" | "bottom";
};

/** Side panel for secondary content or filters. */
export function AppDrawer({
  open,
  onClose,
  title,
  children,
  anchor = "right",
}: AppDrawerProps) {
  return (
    <Drawer anchor={anchor} open={open} onClose={onClose}>
      <Box
        role="dialog"
        aria-label={title}
        sx={{ width: { xs: "100%", sm: 360 }, p: 3 }}
      >
        <Stack
          sx={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            mb: 3,
          }}
        >
          <Typography variant="h6" component="h2">
            {title}
          </Typography>
          <AppIconButton label="Close panel" size="small" onClick={onClose}>
            <X size={18} />
          </AppIconButton>
        </Stack>
        {children}
      </Box>
    </Drawer>
  );
}
