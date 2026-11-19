"use client";

import Button, { type ButtonProps } from "@mui/material/Button";
import type { UiSize } from "@/types/ui";

export type PrimaryButtonProps = Omit<ButtonProps, "variant" | "color"> & {
  size?: UiSize;
};

/** Main call-to-action button for the application. */
export function PrimaryButton({ size = "medium", ...props }: PrimaryButtonProps) {
  return (
    <Button
      variant="contained"
      color="primary"
      size={size}
      disableElevation
      {...props}
    />
  );
}
