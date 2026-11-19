import Chip, { type ChipProps } from "@mui/material/Chip";
import type { ReactElement } from "react";
import type { SemanticTone, UiSize } from "@/types/ui";

export type StatusBadgeProps = {
  label: string;
  tone?: SemanticTone;
  size?: UiSize;
  icon?: ReactElement;
};

const chipColors: Record<SemanticTone, ChipProps["color"]> = {
  primary: "primary",
  success: "success",
  warning: "warning",
  error: "error",
  info: "info",
  neutral: "default",
};

/** Compact semantic label for statuses such as Active, Pending, or Expired. */
export function StatusBadge({
  label,
  tone = "neutral",
  size = "medium",
  icon,
}: StatusBadgeProps) {
  return (
    <Chip
      label={label}
      color={chipColors[tone]}
      icon={icon}
      size={size === "large" ? "medium" : size}
      variant={tone === "neutral" ? "outlined" : "filled"}
    />
  );
}
