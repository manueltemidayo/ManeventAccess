"use client";

import MuiIconButton, { type IconButtonProps } from "@mui/material/IconButton";
import type { ReactNode } from "react";
import type { UiSize } from "@/types/ui";

export type AppIconButtonProps = Omit<IconButtonProps, "size"> & {
  label: string;
  size?: UiSize;
  children: ReactNode;
};

/** Icon-only button with a required accessible label. */
export function AppIconButton({
  label,
  size = "medium",
  children,
  ...props
}: AppIconButtonProps) {
  return (
    <MuiIconButton aria-label={label} size={size} {...props}>
      {children}
    </MuiIconButton>
  );
}
