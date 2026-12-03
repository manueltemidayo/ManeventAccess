import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Ticket } from "lucide-react";
import { appConfig } from "@/config/app-config";

export type GatewayLogoProps = {
  /** Use white treatment when placed on the navy brand panel. */
  onDark?: boolean;
  compact?: boolean;
  /** The sign-up reference uses a letter mark; other screens use a ticket. */
  mark?: "ticket" | "letter";
};

/** Brand mark and lowercase wordmark used on every authentication screen. */
export function GatewayLogo({
  onDark = false,
  compact = false,
  mark = "ticket",
}: GatewayLogoProps) {
  return (
    <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
      <Box
        aria-hidden
        sx={{
          width: compact ? 32 : 38,
          height: compact ? 32 : 38,
          borderRadius: 2.25,
          display: "grid",
          placeItems: "center",
          backgroundColor: onDark ? "#0F6E5C" : "primary.main",
          color: onDark ? "#FFFFFF" : "#FFFFFF",
          flexShrink: 0,
        }}
      >
        {mark === "letter" ? (
          <Typography
            component="span"
            sx={{
              fontWeight: 800,
              fontSize: compact ? "1rem" : "1.2rem",
              lineHeight: 1,
            }}
          >
            G
          </Typography>
        ) : (
          <Ticket size={compact ? 17 : 20} strokeWidth={2.2} />
        )}
      </Box>
      <Typography
        component="span"
        sx={{
          fontWeight: 800,
          fontSize: compact ? "1.1rem" : "1.35rem",
          letterSpacing: "-0.03em",
          textTransform: "lowercase",
          color: onDark ? "#FFFFFF" : "text.primary",
        }}
      >
        {appConfig.name}
      </Typography>
    </Stack>
  );
}
