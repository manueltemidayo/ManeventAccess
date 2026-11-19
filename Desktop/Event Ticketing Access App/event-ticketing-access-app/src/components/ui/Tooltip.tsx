"use client";

import MuiTooltip, { type TooltipProps } from "@mui/material/Tooltip";

export type AppTooltipProps = TooltipProps;

/** Thin wrapper around MUI Tooltip so theme defaults stay consistent. */
export function AppTooltip({ arrow = true, ...props }: AppTooltipProps) {
  return <MuiTooltip arrow={arrow} {...props} />;
}
