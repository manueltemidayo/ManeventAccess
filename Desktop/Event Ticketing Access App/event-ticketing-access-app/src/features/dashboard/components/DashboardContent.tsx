import type { ReactNode } from "react";
import Box from "@mui/material/Box";

export type DashboardContentProps = {
  children: ReactNode;
};

/** Shared main content container for every dashboard route. */
export function DashboardContent({ children }: DashboardContentProps) {
  return (
    <Box
      component="main"
      sx={{
        flex: 1,
        minWidth: 0,
        px: { xs: 2, sm: 3, md: 4 },
        py: { xs: 3, md: 4 },
      }}
    >
      <Box sx={{ width: "100%", maxWidth: "xl", mx: "auto" }}>{children}</Box>
    </Box>
  );
}
