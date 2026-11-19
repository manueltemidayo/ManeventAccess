import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import type { SemanticTone } from "@/types/ui";
import { AppCard } from "./Card";

export type StatisticCardProps = {
  label: string;
  value: ReactNode;
  icon?: ReactNode;
  change?: string;
  tone?: SemanticTone;
};

const toneBackground: Record<SemanticTone, string> = {
  primary: "primary.light",
  success: "success.light",
  warning: "warning.light",
  error: "error.light",
  info: "info.light",
  neutral: "action.hover",
};

const toneColor: Record<SemanticTone, string> = {
  primary: "primary.dark",
  success: "success.dark",
  warning: "warning.dark",
  error: "error.dark",
  info: "info.dark",
  neutral: "text.secondary",
};

/** Compact metric card for dashboards and summary sections. */
export function StatisticCard({
  label,
  value,
  icon,
  change,
  tone = "primary",
}: StatisticCardProps) {
  return (
    <AppCard elevation={1}>
      <Stack
        sx={{ flexDirection: "row", alignItems: "flex-start", gap: 2 }}
      >
        {icon ? (
          <Box
            aria-hidden
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 44,
              height: 44,
              borderRadius: 2,
              backgroundColor: toneBackground[tone],
              color: toneColor[tone],
              flexShrink: 0,
            }}
          >
            {icon}
          </Box>
        ) : null}
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="body2" color="text.secondary">
            {label}
          </Typography>
          <Typography variant="h4" component="p" sx={{ mt: 0.5 }}>
            {value}
          </Typography>
          {change ? (
            <Typography variant="caption" color="text.secondary">
              {change}
            </Typography>
          ) : null}
        </Box>
      </Stack>
    </AppCard>
  );
}
