import Box from "@mui/material/Box";
import type { ReactNode } from "react";
import { BrandPanel, type BrandPanelProps } from "./BrandPanel";

export type AuthLayoutProps = {
  children: ReactNode;
  brand?: BrandPanelProps;
  maxWidth?: number | string;
};

/** Split-screen shell used by all authentication and onboarding screens. */
export function AuthLayout({
  children,
  brand,
  maxWidth = 460,
}: AuthLayoutProps) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", lg: "41% 59%" },
        minHeight: "100vh",
        backgroundColor: "#F5F7FA",
      }}
    >
      <Box
        component="aside"
        sx={{
          display: "block",
          minWidth: 0,
          backgroundColor: "#0B2239",
        }}
      >
        <BrandPanel {...brand} />
      </Box>

      <Box
        component="main"
        sx={{
          flex: 1,
          minWidth: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: { xs: 2, sm: 4, md: 5 },
          py: { xs: 4, md: 6 },
        }}
      >
        <Box sx={{ width: "100%", maxWidth }}>{children}</Box>
      </Box>
    </Box>
  );
}
